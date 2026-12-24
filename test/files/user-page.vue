<script> // error: unicorn/filename-case
export const title = 'User'

export default {
	props: ['user-name'], // error: vue/prop-name-casing, vue/require-prop-types
	beforeRouteEnter() {
		this.title = title
	},
}
</script>

<template>
	<h1>{{ title }}</h1>
</template>
