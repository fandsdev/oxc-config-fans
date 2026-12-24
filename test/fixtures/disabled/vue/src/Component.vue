<script lang="ts">
interface Greet {
	(name: string): string
}

const greet: Greet = name => `Hello, ${name}`

export default {
	beforeRouteEnter() {
		this.greet = greet
	},
}
</script>

<template>
	<p>Hello</p>
</template>
