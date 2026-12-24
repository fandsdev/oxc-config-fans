import { defineConfig } from 'oxlint'

export default defineConfig({
	overrides: [
		{
			files: [
				'**/__tests__/**/*.{js,jsx,ts,tsx}',
				'**/*.spec.{js,jsx,ts,tsx}',
				'**/*.test.{js,jsx,ts,tsx}',
			],
			plugins: ['vitest'],
			rules: {
				'vitest/padding-around-test-blocks': 'error',
			},
		},
	],
})
