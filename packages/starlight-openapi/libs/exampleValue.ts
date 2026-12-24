import type { Parameter } from './parameter'
import { hasDefinedValue, isObjectLike, isRecord } from './predicate'
import {
  getProperties,
  getSchemaFormat,
  getSchemaObjects,
  hasSchemaObject,
  isAdditionalPropertiesWithSchemaObject,
  isArraySchemaType,
  isParameterWithSchemaObject,
  isSchemaObject,
  isSchemaObjectObject,
  type SchemaObject,
} from './schemaObject'

const schemaExampleValuePrecedence = ['const', 'enum', 'default', 'example', 'examples'] as const
const parameterExampleValuePrecedence = ['example', 'examples', 'default', 'const', 'enum'] as const

export function getSchemaAuthoredExampleValue(rootSchema: SchemaObject): unknown {
  return getOrCreateSchemaExampleValue(rootSchema, { createFallback: false })
}

export function createSchemaExampleValue(rootSchema: SchemaObject): unknown {
  return getOrCreateSchemaExampleValue(rootSchema, { createFallback: true })
}

function getOrCreateSchemaExampleValue(rootSchema: SchemaObject, options: { createFallback: boolean }): unknown {
  const seen = new WeakSet<SchemaObject>()

  // The previous value is the collected value from earlier `allOf` schema objects describing the same value.
  // The read-only properties are tracked to avoid making them writable when redeclared.
  function visit(schema: SchemaObject, previousValue?: unknown, readOnlyProperties = new Set<string>()): unknown {
    if (seen.has(schema)) {
      if (isArraySchemaType(schema.type)) return createFallbackValue([], previousValue)
      if (isSchemaObjectObject(schema)) return createFallbackValue({}, previousValue)

      return createFallbackValue(createPrimitiveExampleValue(schema.type, getSchemaFormat(schema)), previousValue)
    }

    seen.add(schema)

    try {
      // Use the first defined value based on an explicit order of precedence.
      const value = getSchemaExampleValueByPrecedence(schema)
      if (value !== undefined) return value

      // For `oneOf` and `anyOf`, try the schema objects based on a priority order and return the first authored or
      // generated value, depending on the `createFallback` option.
      const otherSchemaObjects = getSchemaObjects(schema)?.schemaObjects
      if (otherSchemaObjects) {
        const sortedSchemaObjects = otherSchemaObjects
          .filter((otherSchemaObject) => !seen.has(otherSchemaObject))
          .toSorted((a, b) => getSchemaExamplePriority(b) - getSchemaExamplePriority(a))

        for (const otherSchemaObject of sortedSchemaObjects) {
          const value = visit(otherSchemaObject, previousValue, readOnlyProperties)
          if (value !== undefined) return value
        }
      }

      // For `allOf`, try to merge all schema objects, and fall back to the first defined value. We also need to
      // handle definitions next to `allOf`.
      if ('allOf' in schema && Array.isArray(schema.allOf) && schema.allOf.length > 0) {
        const { allOf, ...ownSchemaObject } = schema
        let mergedValue = previousValue

        for (const otherSchemaObject of [...allOf.filter(isSchemaObject), ownSchemaObject]) {
          const value = visit(otherSchemaObject, mergedValue, readOnlyProperties)

          if (isRecord(mergedValue) && isRecord(value)) {
            mergedValue = { ...mergedValue, ...value }
          } else if (
            isRecord(value) ||
            (value !== undefined && (mergedValue === previousValue || isGenericExampleValue(mergedValue)))
          ) {
            mergedValue = value
          }
        }

        return mergedValue
      }

      // If the schema is an object, recurse through its properties and skip `readOnly` properties when generating a
      // fallback example value.
      if (isSchemaObjectObject(schema)) {
        const value: Record<string, unknown> = isRecord(previousValue) ? { ...previousValue } : {}

        for (const [propertyName, propertySchema] of Object.entries(getProperties(schema))) {
          if (
            options.createFallback &&
            hasDefinedValue(propertySchema, 'readOnly') &&
            propertySchema.readOnly === true
          ) {
            readOnlyProperties.add(propertyName)
          }

          if (readOnlyProperties.has(propertyName)) continue

          const propertyValue = visit(propertySchema, value[propertyName])
          if (propertyValue !== undefined) value[propertyName] = propertyValue
        }

        if (Object.keys(value).length > 0) return value
        if (isAdditionalPropertiesWithSchemaObject(schema.additionalProperties)) {
          const additionalPropertyValue = visit(schema.additionalProperties)
          if (additionalPropertyValue !== undefined) return { additionalProperty: additionalPropertyValue }
        }

        return createFallbackValue({}, previousValue)
      }

      // For array types, use the first item if possible and fall back to an array of primitive values.
      if (isArraySchemaType(schema.type)) {
        if ('items' in schema && isSchemaObject(schema.items)) {
          if (seen.has(schema.items)) return createFallbackValue([], previousValue)

          const previousItems: unknown[] = Array.isArray(previousValue) ? previousValue : []
          const itemValue = visit(schema.items, previousItems[0])
          if (itemValue !== undefined) return [itemValue, ...previousItems.slice(1)]
        }

        return createFallbackValue(['example'], previousValue)
      }

      return createFallbackValue(createPrimitiveExampleValue(schema.type, getSchemaFormat(schema)), previousValue)
    } finally {
      seen.delete(schema)
    }
  }

  // Fallback values are placeholders that should not replace a more meaningful previous value.
  function createFallbackValue(value: unknown, previousValue: unknown): unknown {
    if (!options.createFallback) return undefined
    return isGenericExampleValue(previousValue) ? value : previousValue
  }

  return visit(rootSchema)
}

function getOrCreateParameterExampleValue(parameter: Parameter, options: { createFallback: boolean }): unknown {
  // When using OpenAPI v3 `content` to define a parameter, use the first media type's `example`, then `examples`, then
  // fall back to that media type's schema.
  if (hasDefinedValue(parameter, 'content') && isObjectLike(parameter.content)) {
    const [firstMediaType] = Object.values(parameter.content)

    if (hasDefinedValue(firstMediaType, 'example')) return firstMediaType.example

    if (hasDefinedValue(firstMediaType, 'examples')) {
      const exampleValue = getFirstExampleValue(firstMediaType.examples)
      if (exampleValue !== undefined) return exampleValue
    }

    if (hasSchemaObject(firstMediaType)) {
      return options.createFallback
        ? createSchemaExampleValue(firstMediaType.schema)
        : getSchemaExampleValueByPrecedence(firstMediaType.schema)
    }
  }

  // Handle parameters defined with a schema object.
  if (isParameterWithSchemaObject(parameter)) {
    return options.createFallback
      ? createSchemaExampleValue(parameter.schema)
      : getSchemaExampleValueByPrecedence(parameter.schema)
  }

  return undefined
}

export function createParameterExampleValue(parameter: Parameter): unknown {
  const value = getOrCreateParameterExampleValue(parameter, { createFallback: true })
  if (value !== undefined) return value

  // If no `content` or schema-based value is available, use the parameter primitive type to create a fallback value.
  if ('type' in parameter) return createPrimitiveExampleValue(parameter.type)

  return 'example'
}

export function getParameterExampleValueByPrecedence(parameter: Parameter): unknown {
  const value = getExampleValueByPrecedence(parameter, parameterExampleValuePrecedence)
  if (value !== undefined) return value

  return getOrCreateParameterExampleValue(parameter, { createFallback: false })
}

export function getSchemaExampleValueByPrecedence(value: unknown): unknown {
  return getExampleValueByPrecedence(value, schemaExampleValuePrecedence)
}

function createPrimitiveExampleValue(primitiveType: unknown, format?: string): unknown {
  const type =
    typeof primitiveType === 'string'
      ? primitiveType
      : Array.isArray(primitiveType) && primitiveType.every((item): item is string => typeof item === 'string')
        ? (primitiveType.find((item) => item !== 'null') ?? primitiveType[0])
        : undefined

  switch (type) {
    case 'boolean': {
      return true
    }
    case 'integer':
    case 'number': {
      return 1
    }
    case 'file': {
      return 'file'
    }
    case 'string': {
      switch (format) {
        case 'binary': {
          return 'binary'
        }
        case 'date': {
          return '2026-04-15'
        }
        case 'date-time': {
          return '2026-04-15T12:00:00Z'
        }
        case 'email': {
          return 'hello@example.com'
        }
        case 'uri': {
          return 'https://example.com'
        }
        case 'uuid': {
          return '2489E9AD-2EE2-8E00-8EC9-32D5F69181C0'
        }
      }
    }
  }

  return 'example'
}

function getExampleValueByPrecedence(value: unknown, precedence: readonly ExampleValuePrecedence[]): unknown {
  for (const field of precedence) {
    switch (field) {
      case 'const': {
        if (hasDefinedValue(value, 'const')) return value.const
        break
      }
      case 'default': {
        if (hasDefinedValue(value, 'default')) return value.default
        break
      }
      case 'enum': {
        if (hasDefinedValue(value, 'enum') && Array.isArray(value.enum) && value.enum.length > 0) {
          return value.enum[0]
        }
        break
      }
      case 'example': {
        if (hasDefinedValue(value, 'example')) return value.example
        break
      }
      case 'examples': {
        if (hasDefinedValue(value, 'examples')) {
          const exampleValue = getFirstExampleValue(value.examples)
          if (exampleValue !== undefined) return exampleValue
        }
        break
      }
    }
  }

  return undefined
}

function getFirstExampleValue(examples: unknown): unknown {
  if (!isObjectLike(examples)) return undefined

  const [firstExample] = Object.values(examples)

  return hasDefinedValue(firstExample, 'value') ? firstExample.value : firstExample
}

function getSchemaExamplePriority(schema: SchemaObject): number {
  if (getSchemaExampleValueByPrecedence(schema) !== undefined) return 4
  if ('allOf' in schema && Array.isArray(schema.allOf) && schema.allOf.length > 0) return 3
  if (isSchemaObjectObject(schema)) return 2
  if (isArraySchemaType(schema.type)) return 1
  return 0
}

function isGenericExampleValue(value: unknown): boolean {
  return value === undefined || value === 'example'
}

type ExampleValuePrecedence =
  | (typeof parameterExampleValuePrecedence)[number]
  | (typeof schemaExampleValuePrecedence)[number]
