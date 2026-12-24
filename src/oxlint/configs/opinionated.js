import { defineConfig } from 'oxlint'

export default defineConfig({
	overrides: [
		{
			files: ['**/*.vue'],
			rules: {
				'unicorn/filename-case': [
					'error',
					{
						case: 'pascalCase',
					},
				],
			},
		},
		{
			files: ['**/*.astro'],
			rules: {
				'unicorn/filename-case': [
					'error',
					{
						case: 'pascalCase',
					},
				],
			},
		},
		{
			// Page filenames become URLs, so they follow URL casing.
			files: ['**/pages/**/*.astro'],
			rules: {
				'unicorn/filename-case': [
					'error',
					{
						case: 'kebabCase',
					},
				],
			},
		},
		{
			files: ['**/*.stories.{js,ts}'],
			rules: {
				'unicorn/filename-case': [
					'error',
					{
						case: 'pascalCase',
					},
				],
			},
		},
		{
			files: [
				'**/__tests__/**/*.{js,jsx,ts,tsx}',
				'**/*.spec.{js,jsx,ts,tsx}',
				'**/*.test.{js,jsx,ts,tsx}',
			],
			rules: {
				'unicorn/filename-case': 'off',
			},
		},
		{
			files: ['**/*.{ts,tsx,mts,cts}', '**/*.vue', '**/*.astro'],
			plugins: ['typescript'],
			rules: {
				'typescript/consistent-type-definitions': 'off',
				'typescript/array-type': [
					'error',
					{
						default: 'array-simple',
					},
				],
			},
		},
	],
	plugins: ['unicorn'],
	rules: {
		'unicorn/no-useless-undefined': [
			'error',
			{
				checkArguments: false,
			},
		],
		'unicorn/no-array-for-each': 'error',
	},
})
