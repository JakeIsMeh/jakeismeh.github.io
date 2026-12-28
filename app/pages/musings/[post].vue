<script setup lang="ts">
import { formatDate } from '@vueuse/core';
import Tags from '~/components/Tags.vue';
import { useRoute } from '#app/composables/router';
import { useFetch } from '#app/composables/fetch';
import { Title, DevOnly, StaticMd, Icon, NuxtLink } from '#components';

const dev = import.meta.dev;
const route = useRoute();
const slug = computed(() => route.path.replace(/\/+$/, '') || '/')

const { data: article, error } = await useFetch('/__content/meta' + slug.value);

if (error.value) {
	throw error.value
}
</script>

<template>
	<template v-if="article.data">
		<Title>{{ (article.data.title && article.data.title.trim()) || 'Untitled Post' }}</Title>
		<div class="vstack gap-1">
			<h1 :class="{ devwarn: !(article.data.title && article.data.title.trim()) }">
				{{ (article.data.title && article.data.title.trim()) || 'Untitled Post' }}
			</h1>
			<p v-if="article.data.time || article.data.date">
				{{ formatDate(new Date(article.data.time ?? article.data.date), 'DD MMM YYYY') }}
			</p>
			<DevOnly v-else>
				<p class="devwarn">Missing date</p>
			</DevOnly>
			<Tags :tags="article.data.tags" />
			<p v-if="article.data.subtitle">
				<small><i>{{ article.data.subtitle }}</i></small>
			</p>
			<DevOnly v-else>
				<p class="devinfo">No subtitle</p>
			</DevOnly>
		</div>
		<br />
		<template v-if="dev ? article.nodes.length > 0 : true">
			<!-- <StaticMd :path="slug" class="vstack gap-2" /> -->
			<StaticMd :path="slug" />
		</template>
		<template v-else>
			<h1 class="devwarn">document is empty</h1>
		</template>
	</template>
	<br />
	<p>
		<NuxtLink to="/musings"> <Icon name="ph:arrow-left-bold" />More musings </NuxtLink>
	</p>
</template>

<style lang="scss"></style>
