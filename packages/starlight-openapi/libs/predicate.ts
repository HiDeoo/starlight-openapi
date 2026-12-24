export function isObjectLike(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export function isObjectOrArrayOfObjects(value: unknown): boolean {
  return Array.isArray(value) ? value.some(isObjectLike) : isObjectLike(value)
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return isObjectLike(value) && !Array.isArray(value)
}

export function hasDefinedValue<T extends object, K extends string>(
  value: T | null | undefined,
  key: K,
): value is T & Record<K, unknown>
export function hasDefinedValue<K extends string>(value: unknown, key: K): value is Record<K, unknown>
export function hasDefinedValue(value: unknown, key: string): boolean {
  return isObjectLike(value) && Object.hasOwn(value, key) && value[key] !== undefined
}

export function getDefinedValue(value: unknown, key: string): unknown {
  return hasDefinedValue(value, key) ? value[key] : undefined
}

export function isArray(value: unknown): value is unknown[] {
  return Array.isArray(value)
}
