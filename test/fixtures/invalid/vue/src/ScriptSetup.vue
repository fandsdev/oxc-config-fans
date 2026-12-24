<script setup lang="ts">
import { defineProps, nextTick } from 'vue'

const props = defineProps({
	name: { type: String, default: 'Ed', required: true },
})

nextTick(() => {
	document.title = props.name
})
</script>

<template>
	<p>{{ name }}</p>
</template>
