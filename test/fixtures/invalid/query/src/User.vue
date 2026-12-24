<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'

const props = defineProps<{ id: string }>()
const { data, ...rest } = useQuery({
	queryFn: () => fetch(`/users/${props.id}`),
	queryKey: ['user'],
})
defineExpose({ rest })
</script>

<template>
	<p>{{ data }}</p>
</template>
