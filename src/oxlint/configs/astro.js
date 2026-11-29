import { defineConfig } from 'oxlint'

// oxlint lints only the frontmatter and `<script>` blocks of `.astro` files.
// eslint-plugin-astro rules are not usable: they require astro-eslint-parser
// and silently no-op without it.
export default defineConfig({
	overrides: [
		{
			files: ['**/*.astro'],
			globals: {
				Astro: 'readonly',
				Fragment: 'readonly',
			},
		},
	],
})
