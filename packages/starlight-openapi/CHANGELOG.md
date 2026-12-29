# starlight-openapi

## 0.27.4

### Patch Changes

- [#200](https://github.com/HiDeoo/starlight-openapi/pull/200) [`87d8c54`](https://github.com/HiDeoo/starlight-openapi/commit/87d8c54efa14acb4fd8d20f3e0c5f155d4b96ff8) Thanks [@Paxency](https://github.com/Paxency)! - Fixes schema default values and constraints set to `0`, `false`, or an empty string being hidden or displayed without a label.

- [#202](https://github.com/HiDeoo/starlight-openapi/pull/202) [`5317ff9`](https://github.com/HiDeoo/starlight-openapi/commit/5317ff91dcd4708f93e35b61d376c026e96ffc4a) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes boolean and `null` values not being displayed for `const` and `enum`, and incorrectly formatted array and object default values.

## 0.27.3

### Patch Changes

- [#198](https://github.com/HiDeoo/starlight-openapi/pull/198) [`fd13cbc`](https://github.com/HiDeoo/starlight-openapi/commit/fd13cbc3fb477f1140d8a524de09020fe20e2351) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes potentially missing or incorrect values in generated examples and request snippets for schemas using `allOf`.

## 0.27.2

### Patch Changes

- [#193](https://github.com/HiDeoo/starlight-openapi/pull/193) [`1ac5c02`](https://github.com/HiDeoo/starlight-openapi/commit/1ac5c02f18af4ed1defb7a4e80996fea993a55c8) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a regression where schema property examples were no longer displayed next to their property when a request body, response, or parameter example was displayed.

## 0.27.1

### Patch Changes

- [#187](https://github.com/HiDeoo/starlight-openapi/pull/187) [`5ca2798`](https://github.com/HiDeoo/starlight-openapi/commit/5ca27989b77dbf8a4eb9e09a16ff2203e499f5ff) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes an issue where some metadata of schemas using `oneOf` or `anyOf` could be missing or incorrectly repeated.

## 0.27.0

### Minor Changes

- [#184](https://github.com/HiDeoo/starlight-openapi/pull/184) [`df7a4e4`](https://github.com/HiDeoo/starlight-openapi/commit/df7a4e497a087fa11c833d31d2551dd947e22af4) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a potential issue where some heading levels in operation pages could be skipped.

  ⚠️ **Potentially breaking change:** The heading level of examples and callback response headers now depends on where they are rendered. If you use custom CSS targeting these headings by their element, e.g. `h5`, you may need to update it.

## 0.26.3

### Patch Changes

- [#181](https://github.com/HiDeoo/starlight-openapi/pull/181) [`e81882f`](https://github.com/HiDeoo/starlight-openapi/commit/e81882ffd4a85b1c113fd477422ee6b524715d58) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a potential spacing issue with heading anchor links.

## 0.26.2

### Patch Changes

- [#176](https://github.com/HiDeoo/starlight-openapi/pull/176) [`a4342e6`](https://github.com/HiDeoo/starlight-openapi/commit/a4342e6250ac0509b625e9b2569bff0603a94eec) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes custom Expressive Code configuration being overwritten.

## 0.26.1

### Patch Changes

- [#172](https://github.com/HiDeoo/starlight-openapi/pull/172) [`0e1a6f4`](https://github.com/HiDeoo/starlight-openapi/commit/0e1a6f4b798c9d6fd5d326b520c607d71905aeee) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a build issue for operations with multiple tags.

## 0.26.0

### Minor Changes

- [#166](https://github.com/HiDeoo/starlight-openapi/pull/166) [`ab3d189`](https://github.com/HiDeoo/starlight-openapi/commit/ab3d1898fd07cab0269feb86b8ab25b2d8492b17) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for Astro v7, drops support for Astro v6.

  ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now `0.41.0`.

  Please follow the [upgrade guide](https://github.com/withastro/starlight/releases/tag/%40astrojs%2Fstarlight%400.41.0) to update your project.

## 0.25.3

### Patch Changes

- [#162](https://github.com/HiDeoo/starlight-openapi/pull/162) [`9a36aac`](https://github.com/HiDeoo/starlight-openapi/commit/9a36aac895eb696c287e2af170cb240c6382e162) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes the overview page information card title.

## 0.25.2

### Patch Changes

- [#159](https://github.com/HiDeoo/starlight-openapi/pull/159) [`79e0e12`](https://github.com/HiDeoo/starlight-openapi/commit/79e0e12c26712ed9d3c8e6687a1c1c5b115b752c) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes `required` schema property tags being omitted when combined with `allOf`, `oneOf`, `anyOf`, or `not`.

## 0.25.1

### Patch Changes

- [#154](https://github.com/HiDeoo/starlight-openapi/pull/154) [`16fd42a`](https://github.com/HiDeoo/starlight-openapi/commit/16fd42af982b214ba058da6a497e3bac2b5f68c0) Thanks [@pulsar256](https://github.com/pulsar256)! - Fixes rendering of compound recursive schemas.

## 0.25.0

### Minor Changes

- [#152](https://github.com/HiDeoo/starlight-openapi/pull/152) [`26194b9`](https://github.com/HiDeoo/starlight-openapi/commit/26194b953997b2f5f966486f521fcaba77d2111f) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for operation snippets, including autogenerated code examples and authored `x-codeSamples`, showing how to execute operations.

- [#153](https://github.com/HiDeoo/starlight-openapi/pull/153) [`c49f237`](https://github.com/HiDeoo/starlight-openapi/commit/c49f237227b4c3e7dcbe275b666e3e43a8d7ed09) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for autogenerated request body snippets for JSON-like and URL-encoded form request body media types.

- [#153](https://github.com/HiDeoo/starlight-openapi/pull/153) [`c49f237`](https://github.com/HiDeoo/starlight-openapi/commit/c49f237227b4c3e7dcbe275b666e3e43a8d7ed09) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for autogenerated response snippets for JSON-like response media types.

- [#150](https://github.com/HiDeoo/starlight-openapi/pull/150) [`0f21458`](https://github.com/HiDeoo/starlight-openapi/commit/0f2145896ef7537c05b748be5be50b53b6d87df2) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds a list of operations to overview pages.

- [#146](https://github.com/HiDeoo/starlight-openapi/pull/146) [`817f809`](https://github.com/HiDeoo/starlight-openapi/commit/817f80988dfec9d95e180d3f7674a8dfbd5c79ef) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for on-demand rendered OpenAPI documentation pages by respecting Starlight's [`prerender`](https://starlight.astro.build/reference/configuration/#prerender) configuration option.

- [#149](https://github.com/HiDeoo/starlight-openapi/pull/149) [`12b522b`](https://github.com/HiDeoo/starlight-openapi/commit/12b522b524a65b807ec70961db69377e9618e47d) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Improves the generated OpenAPI markup to provide more consistent CSS selectors for custom styling and theming.

  ⚠️ **Potentially breaking change:** If you have custom CSS targeting generated OpenAPI markup, you may want to double check the visual appearance of the generated pages when updating.

- [#153](https://github.com/HiDeoo/starlight-openapi/pull/153) [`c49f237`](https://github.com/HiDeoo/starlight-openapi/commit/c49f237227b4c3e7dcbe275b666e3e43a8d7ed09) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Unifies the response example UI across OpenAPI v2 and v3.

- [#148](https://github.com/HiDeoo/starlight-openapi/pull/148) [`387f25e`](https://github.com/HiDeoo/starlight-openapi/commit/387f25ef2519d4b36272d9fe40ecec3bb6550cf2) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Improves pagination for generated OpenAPI documentation pages to match Starlight's behavior and configuration options.

- [#149](https://github.com/HiDeoo/starlight-openapi/pull/149) [`12b522b`](https://github.com/HiDeoo/starlight-openapi/commit/12b522b524a65b807ec70961db69377e9618e47d) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Improves the layout and readability of overview pages.

- [#149](https://github.com/HiDeoo/starlight-openapi/pull/149) [`12b522b`](https://github.com/HiDeoo/starlight-openapi/commit/12b522b524a65b807ec70961db69377e9618e47d) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Improves the layout and readability of the Authorizations section.

### Patch Changes

- [#149](https://github.com/HiDeoo/starlight-openapi/pull/149) [`12b522b`](https://github.com/HiDeoo/starlight-openapi/commit/12b522b524a65b807ec70961db69377e9618e47d) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Improves the layout of schema objects, parameters, and response headers for better readability and consistent alignment.

- [#153](https://github.com/HiDeoo/starlight-openapi/pull/153) [`c49f237`](https://github.com/HiDeoo/starlight-openapi/commit/c49f237227b4c3e7dcbe275b666e3e43a8d7ed09) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes syntax highlighting for authored XML examples when the example value is a string.

- [#149](https://github.com/HiDeoo/starlight-openapi/pull/149) [`12b522b`](https://github.com/HiDeoo/starlight-openapi/commit/12b522b524a65b807ec70961db69377e9618e47d) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a potential issue with contact email links on overview pages.

## 0.24.0

### Minor Changes

- [#142](https://github.com/HiDeoo/starlight-openapi/pull/142) [`c23beef`](https://github.com/HiDeoo/starlight-openapi/commit/c23beef0be98d1c926429ebee0328223c811cd1b) Thanks [@alebedev80](https://github.com/alebedev80)! - Adds support for the `x-codeSamples` OpenAPI extension.

## 0.23.1

### Patch Changes

- [#140](https://github.com/HiDeoo/starlight-openapi/pull/140) [`53899d2`](https://github.com/HiDeoo/starlight-openapi/commit/53899d23cb94c7b61aec07ea2ef83ee6207467ea) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes the error message logged when the plugin configuration is invalid.

## 0.23.0

### Minor Changes

- [#138](https://github.com/HiDeoo/starlight-openapi/pull/138) [`58e5e45`](https://github.com/HiDeoo/starlight-openapi/commit/58e5e457997c1078964cfc16110d6fa063a804b7) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for Astro v6, drops support for Astro v5.

  ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now `0.38.0`.

  Please follow the [upgrade guide](https://github.com/withastro/starlight/releases/tag/%40astrojs%2Fstarlight%400.38.0) to update your project.

## 0.22.1

### Patch Changes

- [#135](https://github.com/HiDeoo/starlight-openapi/pull/135) [`bba6ed9`](https://github.com/HiDeoo/starlight-openapi/commit/bba6ed9c4c19f307172ccd0e61f61fa8b6af7c33) Thanks [@nonoakij](https://github.com/nonoakij)! - Fixes a link generation issue when using the Astro `build.format` configuration option set to `file`.

## 0.22.0

### Minor Changes

- [#133](https://github.com/HiDeoo/starlight-openapi/pull/133) [`2e813b1`](https://github.com/HiDeoo/starlight-openapi/commit/2e813b17eb3d7819fc933da7faef422a8f3f554b) Thanks [@nonoakij](https://github.com/nonoakij)! - Adds support for the JSON schema `const` keyword in schema definitions.

## 0.21.1

### Patch Changes

- [#129](https://github.com/HiDeoo/starlight-openapi/pull/129) [`5a55272`](https://github.com/HiDeoo/starlight-openapi/commit/5a552728b1b42c1ff51e332796947243e08d92f8) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Setups trusted publishing using OpenID Connect (OIDC) authentication — no code changes.

## 0.21.0

### Minor Changes

- [#127](https://github.com/HiDeoo/starlight-openapi/pull/127) [`f5141da`](https://github.com/HiDeoo/starlight-openapi/commit/f5141da3c61f62cf9286bbd7f0c21751386d11a8) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds a new [`sidebar.operations.labels`](https://starlight-openapi.vercel.app/configuration/#labels) configuration value of `'path'` to use the operation path as the label for operation sidebar links.

## 0.20.0

### Minor Changes

- [#119](https://github.com/HiDeoo/starlight-openapi/pull/119) [`d5eb2b0`](https://github.com/HiDeoo/starlight-openapi/commit/d5eb2b0f0698884263265c0b8358643504c49057) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Updates the underlying OpenAPI [parser](https://github.com/readmeio/oas/tree/main/packages/parser) to version `4.1.2`.

### Patch Changes

- [#125](https://github.com/HiDeoo/starlight-openapi/pull/125) [`3c2dc5d`](https://github.com/HiDeoo/starlight-openapi/commit/3c2dc5dcb58bcfab8433252785186a63f6571ebc) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes various UI inconsistencies when rendering schema objects.

- [#121](https://github.com/HiDeoo/starlight-openapi/pull/121) [`6b94d76`](https://github.com/HiDeoo/starlight-openapi/commit/6b94d76003a6df9d9a39d82bc8f0ce219d98d823) Thanks [@LouiseMcMahon](https://github.com/LouiseMcMahon)! - Adds an heading before schema object examples to improve clarity and consistency.

## 0.19.1

### Patch Changes

- [#115](https://github.com/HiDeoo/starlight-openapi/pull/115) [`6c37f8e`](https://github.com/HiDeoo/starlight-openapi/commit/6c37f8eee1aae915c76d444d0038379a9613593e) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Prevents a potential build error for OpenAPI schemas containing incorrectly formatted enum values.

## 0.19.0

### Minor Changes

- [#112](https://github.com/HiDeoo/starlight-openapi/pull/112) [`64e03d9`](https://github.com/HiDeoo/starlight-openapi/commit/64e03d9201a0dc30bad088b83cede5f1f04aea09) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for specifying custom sidebar groups for individual OpenAPI schemas.

  When generating documentation for multiple schemas, this allows you to place the generated documentation pages for each schema anywhere in the Starlight sidebar, even in different sidebar groups.

  See the ["Sidebar groups"](https://starlight-openapi.vercel.app/configuration/#sidebar-groups) section in the documentation for more information.

## 0.18.0

### Minor Changes

- [#109](https://github.com/HiDeoo/starlight-openapi/pull/109) [`6de8f2b`](https://github.com/HiDeoo/starlight-openapi/commit/6de8f2bfbba77dc3ed20d5ca307994da5cfc8998) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Respects Starlight convention to generate URLs with a trailing slash when using the [`trailingSlash: 'ignore'`](https://docs.astro.build/en/reference/configuration-reference/#trailingslash) Astro configuration option (the default) as many common hosting providers redirect to URLs with a trailing slash by default.

### Patch Changes

- [#109](https://github.com/HiDeoo/starlight-openapi/pull/109) [`6de8f2b`](https://github.com/HiDeoo/starlight-openapi/commit/6de8f2bfbba77dc3ed20d5ca307994da5cfc8998) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a sidebar link generation issue when using the Astro `trailingSlash` configuration option set to `always`.

## 0.17.0

### Minor Changes

- [#103](https://github.com/HiDeoo/starlight-openapi/pull/103) [`4179569`](https://github.com/HiDeoo/starlight-openapi/commit/41795691d108dd609cf3785a05ba5f3e126c06b9) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for [callbacks](https://swagger.io/docs/specification/v3_0/callbacks/) in OpenAPI 3 specs.

## 0.16.1

### Patch Changes

- [#100](https://github.com/HiDeoo/starlight-openapi/pull/100) [`1b00fcf`](https://github.com/HiDeoo/starlight-openapi/commit/1b00fcf91a7573d2caf5bdd6a3425b411f0f6f09) Thanks [@cruzdanilo](https://github.com/cruzdanilo)! - Fixes an issue preventing numeric enum values from being rendered.

## 0.16.0

### Minor Changes

- [#96](https://github.com/HiDeoo/starlight-openapi/pull/96) [`933cc5c`](https://github.com/HiDeoo/starlight-openapi/commit/933cc5c2c7d400c5f2392679620cb3daddd787d2) Thanks [@HiDeoo](https://github.com/HiDeoo)! - ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now version `0.34.0`.

  Please use the `@astrojs/upgrade` command to upgrade your project:

  ```sh
  npx @astrojs/upgrade
  ```

- [#96](https://github.com/HiDeoo/starlight-openapi/pull/96) [`933cc5c`](https://github.com/HiDeoo/starlight-openapi/commit/933cc5c2c7d400c5f2392679620cb3daddd787d2) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds clickable anchor links to headings which respects the Starlight [`markdown.headingLinksSection`](https://starlight.astro.build/reference/configuration/#headinglinks) configuration option.

## 0.15.0

### Minor Changes

- [#94](https://github.com/HiDeoo/starlight-openapi/pull/94) [`9b95bca`](https://github.com/HiDeoo/starlight-openapi/commit/9b95bca2f91225a096393d5e0584b6def658c23d) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for schemas using version `3.0.4` of the OpenAPI specification by updating the OpenAPI and Swagger API definitions parser used internally.

## 0.14.4

### Patch Changes

- [#90](https://github.com/HiDeoo/starlight-openapi/pull/90) [`6953670`](https://github.com/HiDeoo/starlight-openapi/commit/6953670897d4fad2125bf66f31bfe936e9d1ba3d) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes potential sidebar link issues when using the Astro `base` option.

## 0.14.3

### Patch Changes

- [#88](https://github.com/HiDeoo/starlight-openapi/pull/88) [`d2cdf30`](https://github.com/HiDeoo/starlight-openapi/commit/d2cdf3008aa7693b73d306f7d2fe2e0cc2f9e05a) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a compatibility issue with some other Starlight plugins due to how the sidebar entries for the generated pages were being created.

## 0.14.2

### Patch Changes

- [#86](https://github.com/HiDeoo/starlight-openapi/pull/86) [`ecc5bb3`](https://github.com/HiDeoo/starlight-openapi/commit/ecc5bb3c710a0f0f426198c5af980ec95c964cba) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes syntax highlighting issues for many examples where the code block language was not properly inferred.

## 0.14.1

### Patch Changes

- [#83](https://github.com/HiDeoo/starlight-openapi/pull/83) [`dc88650`](https://github.com/HiDeoo/starlight-openapi/commit/dc886506e811b78512a3c87702fe4c8372e1fae5) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Ensures property titles are rendered when provided in a schema.

## 0.14.0

### Minor Changes

- [#80](https://github.com/HiDeoo/starlight-openapi/pull/80) [`d6175bc`](https://github.com/HiDeoo/starlight-openapi/commit/d6175bc807b52e4d38e3771b83df16b11346a25a) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds a new [`sidebar.operations.sort`](https://starlight-openapi.vercel.app/configuration/#sort) configuration option to configure the sorting method for the operation sidebar links.

  The current behavior to sort the operation sidebar links in the order they appear in the OpenAPI document is preserved by default. Setting this option to `'alphabetical'` will sort the operation sidebar links alphabetically.

- [#80](https://github.com/HiDeoo/starlight-openapi/pull/80) [`d6175bc`](https://github.com/HiDeoo/starlight-openapi/commit/d6175bc807b52e4d38e3771b83df16b11346a25a) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Deprecates the sidebar `label`, `collapsed`, and `sidebarMethodBadges` options in favor of a new [`sidebar`](https://starlight-openapi.vercel.app/configuration/#sidebar) option object.

  The previous options are still supported for backward compatibility, but they will be removed in a future release.

  ```diff
  starlightOpenAPI([
    {
      base: 'api',
      schema: '../schemas/api-schema.yaml',
  -   label: 'My API',
  -   collapsed: false,
  -   sidebarMethodBadges: true,
  +   sidebar: {
  +     label: 'My API',
  +     collapsed: false,
  +     operations: { badges: true },
  +   },
    },
  ])
  ```

- [#80](https://github.com/HiDeoo/starlight-openapi/pull/80) [`d6175bc`](https://github.com/HiDeoo/starlight-openapi/commit/d6175bc807b52e4d38e3771b83df16b11346a25a) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds a new [`sidebar.tags.sort`](https://starlight-openapi.vercel.app/configuration/#sort-1) configuration option to configure the sorting method for the tag sidebar groups.

  The current behavior to sort the tag sidebar groups in the order they appear in the OpenAPI document is preserved by default. Setting this option to `'alphabetical'` will sort the tag sidebar groups alphabetically.

- [#80](https://github.com/HiDeoo/starlight-openapi/pull/80) [`d6175bc`](https://github.com/HiDeoo/starlight-openapi/commit/d6175bc807b52e4d38e3771b83df16b11346a25a) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds a new [`sidebar.operations.labels`](https://starlight-openapi.vercel.app/configuration/#labels) configuration option to define whether the operation sidebar labels should use the operation ID or summary.

  The current behavior to use the operation summary and fall back to the operation ID if no summary is provided is preserved by default. Setting this option to `'operationId'` will always use the operation ID as the operation sidebar label.

### Patch Changes

- [#80](https://github.com/HiDeoo/starlight-openapi/pull/80) [`d6175bc`](https://github.com/HiDeoo/starlight-openapi/commit/d6175bc807b52e4d38e3771b83df16b11346a25a) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a rendering issue for model definition properties using nested `allOf` properties.

- [#80](https://github.com/HiDeoo/starlight-openapi/pull/80) [`d6175bc`](https://github.com/HiDeoo/starlight-openapi/commit/d6175bc807b52e4d38e3771b83df16b11346a25a) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a syntax highlighting issue for response [examples defined at the object-level in a reference of the `components` section](https://swagger.io/docs/specification/v3_0/adding-examples/#object-and-property-examples).

## 0.13.0

### Minor Changes

- [#75](https://github.com/HiDeoo/starlight-openapi/pull/75) [`52dd833`](https://github.com/HiDeoo/starlight-openapi/commit/52dd833ca0cb2bcac14693f95ebe9bfd758232a5) Thanks [@HiDeoo](https://github.com/HiDeoo)! - ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now version `0.32.0`.

  Please use the `@astrojs/upgrade` command to upgrade your project:

  ```sh
  npx @astrojs/upgrade
  ```

## 0.12.1

### Patch Changes

- [#73](https://github.com/HiDeoo/starlight-openapi/pull/73) [`beeb586`](https://github.com/HiDeoo/starlight-openapi/commit/beeb586577d2b88923bc1909995031ce41e90ce9) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds `astro` as a peer dependency to prevent potential build errors in monorepos with hoisting disabled.

## 0.12.0

### Minor Changes

- [#70](https://github.com/HiDeoo/starlight-openapi/pull/70) [`b6679d7`](https://github.com/HiDeoo/starlight-openapi/commit/b6679d762e9a07ca5e5df73242783a9e5f81169d) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Improves formatting of query parameter examples based on the [`style` and `explode` property values](https://swagger.io/specification/#fixed-fields-for-use-with-schema) and the [RFC 6570 URI template specification](https://datatracker.ietf.org/doc/html/rfc6570).

## 0.11.0

### Minor Changes

- [#67](https://github.com/HiDeoo/starlight-openapi/pull/67) [`194dfe7`](https://github.com/HiDeoo/starlight-openapi/commit/194dfe771958a33883da251503495f49cf140b54) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds a new [`sidebarMethodBadges`](https://starlight-openapi.vercel.app/configuration/#sidebarmethodbadges) schema configuration option to display badges next to sidebar operation links with the associated HTTP method.

## 0.10.0

### Minor Changes

- [#63](https://github.com/HiDeoo/starlight-openapi/pull/63) [`b19e249`](https://github.com/HiDeoo/starlight-openapi/commit/b19e24982ee893d49d117ca933fd8900db1d7522) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds overview pages for operations grouped by tags defined with a `description` or `externalDocs` fields displaying the tag's information.

## 0.9.0

### Minor Changes

- [#58](https://github.com/HiDeoo/starlight-openapi/pull/58) [`f91f2f4`](https://github.com/HiDeoo/starlight-openapi/commit/f91f2f4ac62c7fd0f00c48d6547158d464886aa9) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for Astro v5, drops support for Astro v4.

  ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now `0.30.0`.

  Please follow the [upgrade guide](https://github.com/withastro/starlight/releases/tag/%40astrojs/starlight%400.30.0) to update your project.
