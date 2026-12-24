<script setup lang="ts">
import { nextTick, ref } from 'vue'

interface Props {
	name: string
	tags?: string[]
}

const { name, tags = [] } = defineProps<Props>()
const emit = defineEmits<{ select: [name: string] }>()
const isOpen = ref(false)

async function open(): Promise<void> {
	isOpen.value = true
	await nextTick()
	emit('select', name)
}
</script>

<template>
	<button type="button" @click="open">{{ name }}: {{ tags.length }}</button>
</template>
