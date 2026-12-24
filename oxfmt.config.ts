import { defineConfig } from './src/oxfmt/index.js'

export default defineConfig({
	// The formatter would move the comments that mark expected errors.
	ignorePatterns: ['test/files/**'],
})
