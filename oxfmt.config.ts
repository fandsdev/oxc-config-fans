import { defineConfig } from './src/oxfmt/index.js'

export default defineConfig({
	// Reformatting would fix the problems that fixtures must contain.
	ignorePatterns: ['test/fixtures/**'],
})
