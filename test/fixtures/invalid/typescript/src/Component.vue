<script setup lang="ts">
interface Named {
	(name: string): string
}

type User = {
	greet: Named
	tags: Array<string>
	value: any
}

function open(user: User): void {
	// @ts-ignore
	user.tags.length > 1
	fetch('/user')
	user.tags.filter(async tag => tag)
}

const total: number = 'text'

defineExpose({ open })
</script>

<template>
	<p>{{ total }}</p>
</template>
