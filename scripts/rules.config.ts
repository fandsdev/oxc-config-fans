import { defineConfig } from '../src/oxlint/index.js'

// `scripts/generate-rules.ts` passes options through this variable to see
// what each option enables. Without it, every option is on.
const options = process.env.RULES_OPTIONS
	? JSON.parse(process.env.RULES_OPTIONS)
	: {
			typescript: true,
			vue: { a11y: true },
			react: true,
			nextjs: true,
			astro: true,
			query: true,
			vitest: true,
			perfectionist: true,
			opinionated: true,
		}

export default defineConfig(options)
