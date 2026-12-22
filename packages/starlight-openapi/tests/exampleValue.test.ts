import { createSchemaExampleValue } from '../libs/exampleValue'

import { expect, test } from './test'

test('includes properties defined next to `allOf` in a generated example', () => {
  expect(
    createSchemaExampleValue({
      type: 'object',
      allOf: [{ type: 'object', properties: { id: { type: 'integer' } } }],
      properties: { name: { type: 'string' } },
    }),
  ).toEqual({ id: 1, name: 'example' })
})
