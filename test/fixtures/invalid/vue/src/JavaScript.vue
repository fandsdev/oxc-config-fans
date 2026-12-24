<script setup>
const props = defineProps(['name'])

defineExpose({ props })
</script>

<template>
	<p>{{ name }}</p>
</template>
