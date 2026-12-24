import { defineConfig } from './src/oxlint/index.js'

export default defineConfig({
	// These files contain errors on purpose, see `test/oxlint.test.ts`.
	ignorePatterns: ['test/files/**'],
	typescript: true,
	vitest: true,
	perfectionist: true,
})
