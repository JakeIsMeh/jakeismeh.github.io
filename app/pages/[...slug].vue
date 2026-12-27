<script setup lang="ts">
import { useRoute } from '#app/composables/router';
import { useFetch } from '#app/composables/fetch';
import { Title, StaticMd } from '#components';

const route = useRoute();
const slug = computed(() => route.path.replace(/\/+$/, '') || '/')

const { data: meta, error } = await useFetch('/__content/meta' + slug.value);

if (error.value) {
	throw error.value;
}
</script>

<template>
	<Title v-if="meta.data?.title">{{ meta.data.title }}</Title>
	<StaticMd :path="route.path" />
</template>
