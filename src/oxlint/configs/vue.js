import { defineConfig } from 'oxlint'

export default defineConfig({
	overrides: [
		{
			files: ['**/*.vue'],
			plugins: ['vue', 'typescript'],
			rules: {
				'vue/no-multiple-slot-args': 'warn',
				'vue/no-required-prop-with-default': 'warn',
				'vue/prop-name-casing': 'warn',
				'vue/require-prop-types': 'warn',
				'vue/next-tick-style': 'error',
				'vue/define-props-declaration': ['error', 'type-based'],
				'vue/no-import-compiler-macros': 'error',
				'typescript/prefer-function-type': 'off',

				// Must stay in the override: the `vue` plugin is enabled only here, and
				// its categories would turn these rules back on.
				'vue/no-this-in-before-route-enter': 'off',
				'vue/require-default-export': 'off',
			},
		},
	],
})
