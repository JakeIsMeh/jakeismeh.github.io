<script setup lang="ts">
import { MarkdownDocument } from '@comark/vue';

const route = useRoute();

const { data: meta, error } = await useFetch('/__content/meta' + route.path);

if (error.value) {
	throw createError({
		status: error.value.status,
		statusText: error.value.statusText,
		message: error.value.message,
		fatal: true,
	});
}
</script>

<template>
	<Title v-if="meta.data?.title">{{ meta.data.title }}</Title>
	<StaticMd :path="route.path" />
</template>
