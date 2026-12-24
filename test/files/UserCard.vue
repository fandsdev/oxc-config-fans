<script setup lang="ts">
import { nextTick, ref } from 'vue'

// Function types can be interfaces in `.vue` files.
interface Format {
	(name: string): string
}

interface Props {
	format: Format
	names: Array<string> // error: typescript/array-type
	value: any // error: typescript/no-explicit-any
}

const { format, names, value } = defineProps<Props>()
const isOpen = ref(false)

function open(): void {
	isOpen.value = true
	nextTick(() => { // error: vue/next-tick-style
		console.log(value) // error: no-console
	})
}
</script>

<template>
	<button type="button" @click="open">{{ names.map(format) }}</button>
</template>
