import { defineConfig } from './src/oxlint/index.js'

export default defineConfig({
	ignorePatterns: ['test/fixtures/**'],
	typescript: true,
	vitest: true,
	perfectionist: true,
})
