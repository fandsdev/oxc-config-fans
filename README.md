# OXC Config Fans

Opinionated and flexible [oxlint][oxlint] and [oxfmt][oxfmt] configs with
[TypeScript][typescript], [Vue][vue], [React][react], [Next.js][nextjs] support —
the OXC counterpart of [eslint-config-fans][eslint-config-fans].

- **Modern**: Rust-powered toolchain with pregenerated TypeScript definitions
- **Strict**: Opinionated and rigorous linting rules for better code quality
- **Flexible**: Framework-agnostic with optional plugins
- **Zero-config**: Works out of the box, customize as needed
- **Fast**: 50–100x faster linting and formatting than ESLint/Prettier
- **Actively maintained** and **production-tested** across diverse
  client projects at [FANS][fans] — both new and existing

**oxlint default plugins:** [`javascript`][oxlint-js], [`unicorn`][unicorn],
[`promise`][promise], [`node`][node], [`de-morgan`][de-morgan], [`e18e`][e18e]

**oxlint optional plugins:** [`typescript`][typescript], [`vue`][vue],
[`react`][react], [`nextjs`][nextjs], [`vitest`][vitest],
[`perfectionist`][perfectionist], [`vuejs-accessibility`][vue-a11y],
[`@tanstack/query`][eslint-plugin-query]

[**View unsupported rules**][unsupported-rules]

## Table of Contents

- [oxfmt](#oxfmt)
  - [Usage](#usage)
  - [Customization](#customization)
    - [Available Options](#available-options)
    - [Ignores](#ignores)
    - [Sort Imports](#sort-imports)
    - [Sort Tailwind CSS Classes](#sort-tailwind-css-classes)
    - [Astro](#astro)
    - [Overrides](#overrides)
- [oxlint](#oxlint)
  - [Usage](#usage-1)
  - [Customization](#customization-1)
    - [Available Options](#available-options-1)
    - [Ignores](#ignores-1)
    - [Rule Categories](#rule-categories)
    - [TypeScript](#typescript)
    - [TypeScript Type-Aware Linting](#typescript-type-aware-linting)
    - [Ecosystem Performance](#ecosystem-performance)
    - [Named Import and Export Sorting](#named-import-and-export-sorting)
    - [Opinionated Mode](#opinionated-mode)
    - [Custom Configurations and Overrides](#custom-configurations-and-overrides)
  - [Framework Support](#framework-support)
    - [Vue](#vue)
    - [React](#react)
    - [Next.js](#nextjs)
    - [Astro](#astro-1)
    - [Not Supported Frameworks](#not-supported-frameworks)
- [Not Supported](#not-supported)
- [Inspired By](#inspired-by)
- [Contributing](#contributing)

## oxfmt

[oxfmt][oxfmt] is a Rust-based code formatter by [void(0)][voidzero] —
a significantly faster alternative to Prettier.

This config ships with opinionated formatting defaults and import sorting out of the box.

### Usage

Install the packages:

```bash
pnpm add -D oxc-config-fans oxfmt
```

Create `oxfmt.config.ts` in your project root:

```typescript
import { defineConfig } from 'oxc-config-fans/oxfmt'

export default defineConfig()
```

### Customization

#### Available Options

```typescript
interface DefineConfigOptions {
	// Glob patterns for files and directories to ignore
	ignorePatterns?: string[] // default: []

	// Sort imports — true uses package defaults, object shallow-merges with them
	sortImports?: boolean | SortImportsConfig // default: true

	// Sort Tailwind CSS classes — true uses package defaults ({ functions: ['clsx'] })
	sortTailwindcss?: boolean | SortTailwindcssConfig // default: false

	// Format .astro files (requires @astrojs/compiler-rs)
	astro?: boolean | AstroConfig // default: false
}
```

#### Ignores

You can specify files and directories to skip formatting:

```typescript
export default defineConfig({
	ignorePatterns: ['legacy/**', 'generated/**'],
})
```

#### Sort Imports

Import sorting is enabled by default using a group order compatible with
[`eslint-plugin-perfectionist`][perfectionist]:

```typescript
export default defineConfig({
	sortImports: true, // default
})
```

You can also pass a partial [`SortImportsConfig`][oxfmt-sort-imports] to
shallow-merge with the defaults:

```typescript
export default defineConfig({
	sortImports: {
		newlinesBetween: true,
	},
})
```

#### Sort Tailwind CSS Classes

[Tailwind CSS class sorting][oxfmt-sort-tailwind] is disabled by default.
When enabled, it sorts classes in `clsx()` calls by default:

```typescript
export default defineConfig({
	sortTailwindcss: true,
})
```

You can extend the default functions list:

```typescript
export default defineConfig({
	sortTailwindcss: {
		functions: ['clsx', 'cn', 'cva'],
	},
})
```

#### Astro

[Astro][astro] formatting is disabled by default. It requires
`@astrojs/compiler-rs`:

```bash
pnpm add -D @astrojs/compiler-rs
```

```typescript
export default defineConfig({
	astro: true,
})
```

You can also pass [`prettier-plugin-astro` options][oxfmt-astro]
such as `compressHTML` or `skipFrontmatter`.

#### Overrides

Use the second argument to pass raw [`OxfmtConfig`][oxfmt-config-ref] overrides:

```typescript
export default defineConfig({ sortImports: true }, { printWidth: 100 })
```

## oxlint

[oxlint][oxlint] is a Rust-based linter by [void(0)][voidzero] — 50–100x
faster than ESLint, designed for performance-critical workflows, making it
perfect for large codebases and CI environments.

> **Note:** oxlint doesn't support all ESLint rules yet.
> Check the [generated list of unsupported rules][unsupported-rules] to see
> which rules from [eslint-config-fans][eslint-config-fans] are not available.

### Usage

Install the packages:

```bash
pnpm add -D oxc-config-fans oxlint @e18e/eslint-plugin eslint-plugin-de-morgan
```

For TypeScript projects, also install [`tsrs`][tsrs] to run
[type-aware rules](#typescript):

```bash
pnpm add -D tsrs
```

Create `oxlint.config.ts` in your project root:

```typescript
import { defineConfig } from 'oxc-config-fans/oxlint'

export default defineConfig()
```

### Customization

#### Available Options

```typescript
interface DefineConfigOptions {
	// Glob patterns for files and directories to ignore
	ignorePatterns?: string[] // default: []

	// Enable or configure lint rule categories
	categories?: OxlintConfig['categories'] // default: { correctness: 'error', suspicious: 'error' }

	// Global linter options (e.g. typeAware, typeCheck)
	options?: OxlintConfig['options'] // default: { typeAware: true, typeCheck: true }

	// Enable TypeScript-specific lint rules
	typescript?: boolean // default: false

	// Enable Vue-specific lint rules
	vue?: boolean | { a11y?: boolean } // default: false

	// Enable React-specific lint rules
	react?: boolean // default: false

	// Enable Next.js-specific lint rules (also enables React rules)
	nextjs?: boolean // default: false

	// Enable Astro globals in .astro files
	astro?: boolean // default: false

	// Enable TanStack Query lint rules
	query?: boolean // default: false

	// Enable Vitest lint rules
	vitest?: boolean // default: false

	// Enable ecosystem performance (e18e) rules
	e18e?: boolean // default: true

	// Enable Perfectionist rules for sorting named imports/exports and export statements
	perfectionist?: boolean // default: false

	// Enable opinionated style rules
	opinionated?: boolean // default: false

	// Merge additional raw OxlintConfig objects into the final config
	extends?: OxlintConfig[]
}
```

#### Ignores

You can extend the ignore patterns to skip specific files:

```typescript
export default defineConfig({
	ignorePatterns: ['legacy/**', 'generated/**'],
})
```

#### Rule Categories

By default, the config enables `correctness` and `suspicious` rule categories
as errors. You can override the severity of any category:

```typescript
export default defineConfig({
	categories: {
		correctness: 'error',
		suspicious: 'warn',
		perf: 'warn',
	},
})
```

See the [oxlint config reference][oxlint-config-ref] for all available categories.

#### TypeScript

Enable TypeScript-specific lint rules. Type-aware rules need a backend.
We recommend [`tsrs`][tsrs], the Rust port of TypeScript 7:

```bash
pnpm add -D tsrs
```

oxlint finds `tsrs` on its own and uses it in place of `oxlint-tsgolint`.
It reports the same diagnostics as `oxlint-tsgolint`, but it runs about
3 times faster and uses about half the memory.

[`oxlint-tsgolint`][tsgolint] is still supported. Use it if `tsrs` has a
problem with your project:

```bash
pnpm add -D oxlint-tsgolint
```

If both are installed, oxlint uses `tsrs`.

Both backends bundle their own TypeScript 7.1 compiler, so type-aware rules
and type checking follow TypeScript 7.1 regardless of the `typescript` version
in your project. Your `tsconfig.json` must be valid for TypeScript 7: removed
options such as `baseUrl` are reported as `tsconfig-error`.

```typescript
export default defineConfig({
	typescript: true,
})
```

This enables TypeScript rules for `.ts`, `.vue` and `.astro` files and
type-aware linting (`typeAware` and `typeCheck`). Type-aware rules run only on
`.ts` files: neither backend type-checks `.vue` and `.astro` script blocks.
Enabled rules include `typescript/no-explicit-any`,
`typescript/consistent-type-definitions`, and `typescript/no-misused-promises`.

#### TypeScript Type-Aware Linting

When TypeScript is enabled, type-aware linting rules are active by default
(`typeAware: true` and `typeCheck: true`). You can disable them via the
`options` field:

```typescript
export default defineConfig({
	typescript: true,
	options: {
		typeAware: false,
		typeCheck: false,
	},
})
```

For new projects, we recommend keeping type-aware mode enabled.
For legacy codebases or gradual adoption, you may want to start with
it disabled and enable it later.

#### Ecosystem Performance

The [e18e][e18e] plugin enforces modernization, module replacement, and performance
improvement rules. It is enabled by default and can be disabled if needed:

```typescript
export default defineConfig({
	e18e: false,
})
```

> **Note:** Unlike [eslint-config-fans][eslint-config-fans], fine-grained control
> over individual rule sets (`modernization`, `moduleReplacements`, `performanceImprovements`)
> is not yet supported.

#### Named Import and Export Sorting

[Perfectionist][perfectionist] rules for sorting named imports/exports and export
statements are disabled by default (`eslint-plugin-perfectionist` required):

```bash
pnpm add -D eslint-plugin-perfectionist
```

```typescript
export default defineConfig({
	perfectionist: true,
})
```

> **Note:** For sorting import statement order, use oxfmt's built-in [`sortImports`](#sort-imports) —
> it handles that at the formatter level with zero runtime cost.

#### Opinionated Mode

Opinionated rules are disabled by default. When enabled, they add stricter
conventions such as filename casing and `Array.forEach` restrictions.
Combined with `vitest`, they also require blank lines around test blocks:

```typescript
export default defineConfig({
	opinionated: true,
})
```

#### Custom Configurations and Overrides

You can merge additional raw `OxlintConfig` objects into the final config
using the `extends` option:

```typescript
import type { OxlintConfig } from 'oxlint'
import { defineConfig } from 'oxc-config-fans/oxlint'

const overrides: OxlintConfig = {
	rules: {
		'no-console': 'warn',
	},
}

export default defineConfig({
	typescript: true,
	extends: [overrides],
})
```

### Framework Support

#### Vue

Full support for [Vue][vue] projects with [vue-accessibility][vue-a11y]
and TypeScript integration:

```typescript
export default defineConfig({
	typescript: true,
	vue: true,
})
```

With [vuejs-accessibility][vue-a11y] rules
(`eslint-plugin-vuejs-accessibility` required):

```bash
pnpm add -D eslint-plugin-vuejs-accessibility
```

```typescript
export default defineConfig({
	vue: { a11y: true },
})
```

#### React

Enable React and React Compiler lint rules:

```typescript
export default defineConfig({
	react: true,
})
```

React Compiler rules are native in oxlint, so `eslint-plugin-react-hooks`
is no longer required. The `compiler` option is deprecated and has no effect.
To disable specific rules, override them via `extends`:

```typescript
export default defineConfig({
	react: true,
	extends: [{ rules: { 'react/set-state-in-effect': 'off' } }],
})
```

#### Next.js

Full compatibility with [Next.js][nextjs], automatically enabling React rules
alongside Next.js-specific rules:

```typescript
export default defineConfig({
	nextjs: true,
})
```

#### Astro

Enable [Astro][astro] support:

```typescript
export default defineConfig({
	typescript: true,
	astro: true,
})
```

oxlint lints only the frontmatter and `<script>` blocks of `.astro` files,
not the template. This option adds the `Astro` and `Fragment` globals.
In opinionated mode, components use PascalCase filenames and pages
(`**/pages/**`) use kebab-case, since page filenames become URLs.

> **Note:** [eslint-plugin-astro][eslint-plugin-astro] rules are not supported:
> they require `astro-eslint-parser`, which oxlint can't use.

#### Not Supported Frameworks

[**Nuxt**][nuxt-eslint] from [eslint-config-fans][eslint-config-fans]
is not yet supported.

## Not Supported

oxlint doesn't support all ESLint rules from [eslint-config-fans][eslint-config-fans].
See the [full list of unsupported rules][unsupported-rules].

> We recommend running oxlint alongside [eslint-config-fans][eslint-config-fans] —
> oxlint for fast feedback during development, ESLint for comprehensive checks in CI.
> See the [official guide on running both together][oxlint-eslint-together].

## Inspired By

This configuration is inspired by and builds upon the excellent work of:

- [@logux/oxc-configs][logux-oxc-config]
- [@logux/eslint-config][logux-config]
- [@sxzz/eslint-config][sxzz-config]
- [@antfu/eslint-config][antfu-config]

## Contributing

This package can be installed directly from the repository, thanks to our
pure JavaScript implementation with TypeScript definitions provided
via `.d.ts` files — no compilation step required.

```bash
pnpm add -D github:fandsdev/oxc-config-fans
```

All versions follow [Semantic Versioning][semver].

[fans]: https://fans.dev/
[oxlint]: https://oxc.rs/docs/guide/usage/linter.html
[tsrs]: https://github.com/oxc-project/tsrs
[tsgolint]: https://github.com/oxc-project/tsgolint
[oxfmt]: https://oxc.rs/docs/guide/usage/formatter.html
[voidzero]: https://voidzero.dev/
[oxlint-js]: https://oxc.rs/docs/guide/usage/linter/plugins.html#eslint
[unicorn]: https://github.com/sindresorhus/eslint-plugin-unicorn
[promise]: https://github.com/eslint-community/eslint-plugin-promise
[node]: https://github.com/eslint-community/eslint-plugin-n
[de-morgan]: https://github.com/jonathanharrell/eslint-plugin-de-morgan
[e18e]: https://github.com/e18e/eslint-plugin
[typescript]: https://oxc.rs/docs/guide/usage/linter/plugins.html#typescript
[vue]: https://oxc.rs/docs/guide/usage/linter/plugins.html#vue
[react]: https://oxc.rs/docs/guide/usage/linter/plugins.html#react
[nextjs]: https://oxc.rs/docs/guide/usage/linter/plugins.html#nextjs
[vitest]: https://oxc.rs/docs/guide/usage/linter/plugins.html#vitest
[perfectionist]: https://perfectionist.dev/
[vue-a11y]: https://vue-a11y.github.io/eslint-plugin-vuejs-accessibility/
[eslint-plugin-query]: https://tanstack.com/query/latest/docs/eslint/eslint-plugin-query
[oxlint-config-ref]: https://oxc.rs/docs/guide/usage/linter/config-file-reference.html
[oxfmt-config-ref]: https://oxc.rs/docs/guide/usage/formatter/quickstart.html#create-a-config-file
[oxfmt-sort-imports]: https://oxc.rs/docs/guide/usage/formatter/sorting.html#sort-imports
[oxfmt-sort-tailwind]: https://oxc.rs/docs/guide/usage/formatter/sorting.html#sort-tailwind-css-classes
[oxlint-eslint-together]: https://oxc.rs/docs/guide/usage/linter/migrate-from-eslint.html#running-oxlint-and-eslint-together
[nuxt-eslint]: https://eslint.nuxt.com/
[astro]: https://astro.build/
[eslint-plugin-astro]: https://ota-meshi.github.io/eslint-plugin-astro/
[oxfmt-astro]: https://oxc.rs/docs/guide/usage/formatter/config-file-reference.html#astro
[logux-oxc-config]: https://github.com/logux/oxc-configs/tree/main
[logux-config]: https://github.com/logux/eslint-config
[sxzz-config]: https://github.com/sxzz/eslint-config
[antfu-config]: https://github.com/antfu/eslint-config
[eslint-config-fans]: https://github.com/fandsdev/eslint-config-fans
[unsupported-rules]: ./UNSUPPORTED-RULES.md
[semver]: https://semver.org/
