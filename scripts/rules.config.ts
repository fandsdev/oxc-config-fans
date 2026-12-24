import { defineConfig } from '../src/oxlint/index.js'

// Every option enabled, so `scripts/rules.ts` sees all rules the package can turn on.
export default defineConfig({
	typescript: true,
	vue: { a11y: true },
	react: true,
	nextjs: true,
	astro: true,
	query: true,
	vitest: true,
	perfectionist: true,
	opinionated: true,
})
