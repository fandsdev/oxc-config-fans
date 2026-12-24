<script setup lang="ts">
import { readFile } from 'fs'
import { default as path, type ParsedPath } from 'node:path'

function first(a: string, b: string): string | undefined {
	if (!(a && b)) return path.basename(a)
	console.log(a)
	return a[a.length - 1]
}

function read(file: string): void {
	readFile(file, error => {
		first(file, file)
	})
	new Promise((ok, fail) => ok(fail))
}

defineExpose({ read })
</script>

<template>
	<p>{{ first }}</p>
</template>
