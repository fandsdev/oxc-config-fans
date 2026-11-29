import { defineConfig } from 'oxlint'

// Native ports of the React Compiler rules from eslint-plugin-react-hooks
// recommended. `react-hooks/config` and `react-hooks/gating` have no native
// equivalent.
export default defineConfig({
	plugins: ['react'],
	rules: {
		'react/refs': 'error',
		'react/set-state-in-effect': 'error',
		'react/set-state-in-render': 'error',
		'react/static-components': 'error',
		'react/use-memo': 'error',
		'react/preserve-manual-memoization': 'error',
		'react/immutability': 'error',
		'react/globals': 'error',
		'react/error-boundaries': 'error',
		'react/purity': 'error',
		'react/unsupported-syntax': 'warn',
		'react/incompatible-library': 'warn',

		// Not in eslint-plugin-react-hooks recommended, under evaluation.
		// hooks overlaps react/rules-of-hooks, the dependency rules overlap
		// react/exhaustive-deps, capitalized-calls overlaps new-cap.
		'react/hooks': 'error',
		'react/exhaustive-effect-dependencies': 'error',
		'react/memo-dependencies': 'error',
		'react/capitalized-calls': 'error',
		'react/void-use-memo': 'error',
		'react/no-deriving-state-in-effects': 'error',
	},
})
