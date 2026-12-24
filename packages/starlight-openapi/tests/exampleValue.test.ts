import type { OpenAPIV3 } from 'openapi-types'

import { createSchemaExampleValue, getSchemaAuthoredExampleValue } from '../libs/exampleValue'

import { expect, test } from './test'

test.describe('allOf', () => {
  test('includes properties defined next to `allOf`', () => {
    expect(
      createSchemaExampleValue({
        allOf: [{ type: 'object', properties: { id: { type: 'integer' } } }],
        properties: { name: { type: 'string' } },
      }),
    ).toEqual({ id: 1, name: 'example' })
  })

  test('supports schema objects only defining required properties', () => {
    expect(
      createSchemaExampleValue({
        type: 'object',
        allOf: [{ required: ['name'] }],
        properties: { name: { type: 'string' } },
      }),
    ).toEqual({ name: 'example' })
  })

  test('does not replace meaningful values with placeholders for redeclared properties', () => {
    expect(
      createSchemaExampleValue({
        allOf: [
          {
            type: 'object',
            properties: {
              id: { type: 'integer' },
              name: { type: 'string', example: 'Rex' },
              owner: { type: 'object', properties: { id: { type: 'integer' } } },
            },
          },
        ],
        properties: {
          id: { description: 'The dog ID.' },
          name: { type: 'string', description: 'The dog name.' },
          owner: { type: 'object', properties: { name: { type: 'string' } } },
        },
      }),
    ).toEqual({ id: 1, name: 'Rex', owner: { id: 1, name: 'example' } })
  })

  test('uses more specific values from redeclared properties', () => {
    expect(
      createSchemaExampleValue({
        allOf: [{ type: 'object', properties: { birthday: { type: 'string' }, kind: { type: 'string' } } }],
        properties: {
          birthday: { type: 'string', format: 'date' },
          kind: { type: 'string', enum: ['dog'] },
        },
      }),
    ).toEqual({ birthday: '2026-04-15', kind: 'dog' })
  })

  test('does not include additional properties when other properties are available', () => {
    expect(
      createSchemaExampleValue({
        type: 'object',
        allOf: [{ type: 'object', properties: { id: { type: 'integer' } } }],
        additionalProperties: { type: 'string' },
      }),
    ).toEqual({ id: 1 })
  })

  test('does not include redeclared read-only properties', () => {
    expect(
      createSchemaExampleValue({
        allOf: [{ type: 'object', properties: { id: { type: 'integer', readOnly: true }, name: { type: 'string' } } }],
        properties: { id: { description: 'The dog ID.' } },
      }),
    ).toEqual({ name: 'example' })
  })

  test('prefers objects over other values', () => {
    expect(
      createSchemaExampleValue({
        allOf: [
          { nullable: true, example: null },
          { type: 'object', properties: { id: { type: 'integer' } } },
        ],
      }),
    ).toEqual({ id: 1 })
  })

  test('preserves values for recursive redeclared properties', () => {
    const dog: OpenAPIV3.NonArraySchemaObject = {
      allOf: [
        {
          type: 'object',
          properties: { parent: { type: 'object', properties: { id: { type: 'integer' } } } },
        },
      ],
      // We use a getter for the schema to dynamically reference itself like a recursive `$ref` would.
      get properties() {
        return { parent: dog }
      },
    }

    expect(createSchemaExampleValue(dog)).toEqual({ parent: { id: 1 } })
  })

  test('preserves authored arrays for redeclared properties', () => {
    expect(
      createSchemaExampleValue({
        allOf: [
          {
            type: 'object',
            properties: { tags: { type: 'array', items: { type: 'string' }, example: ['good', 'boy'] } },
          },
        ],
        properties: { tags: { type: 'array', items: { type: 'string' } } },
      }),
    ).toEqual({ tags: ['good', 'boy'] })
  })

  test('merges authored values', () => {
    expect(
      getSchemaAuthoredExampleValue({
        allOf: [{ type: 'object', properties: { id: { type: 'integer', example: 7 } } }],
        properties: { name: { type: 'string', example: 'Rex' } },
      }),
    ).toEqual({ id: 7, name: 'Rex' })
  })
})
