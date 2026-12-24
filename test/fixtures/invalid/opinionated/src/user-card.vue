<script setup lang="ts">
defineProps<{ tags: (number | string)[] }>()
</script>

<template>
	<p>{{ tags }}</p>
</template>
