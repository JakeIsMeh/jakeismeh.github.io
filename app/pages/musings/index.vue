<script setup>
import { formatDate } from '@vueuse/core';
import Tags from '~/components/Tags.vue';
import { useFetch } from '#app/composables/fetch';
import { createError } from '#app/composables/error';
import { Title, NuxtLink, DevOnly } from '#components';

const { data, error } = await useFetch('/__content/list_folder');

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
	<Title>musings</Title>
	<h1>musings</h1>
	<br />
	<main id="posts" class="vstack">
		<template v-if="data && data.length > 0">
			<div v-for="article in data" class="vstack gap-1">
				<h2>
					<NuxtLink
						:to="article.path"
						:class="{ devwarn: !(article.data.title && article.data.title.trim()) }"
						>{{
							(article.data.title && article.data.title.trim()) || 'Untitled Post'
						}}</NuxtLink
					>
				</h2>
				<span class="hstack gap-1 f-ai-bl">
					<span v-if="article.data.time || article.data.date">
						{{
							formatDate(
								new Date(article.data.time ?? article.data.date),
								'DD MMM YYYY',
							)
						}}
					</span>
					<DevOnly v-else>
						<p class="devwarn">Missing date</p>
					</DevOnly>
					<Tags :tags="article.data.tags" />
				</span>
				<p v-if="article.data.subtitle">
					<small><i>{{ article.data.subtitle }}</i></small>
				</p>
				<DevOnly v-else>
					<p class="devinfo">No subtitle</p>
				</DevOnly>
			</div>
		</template>
		<p v-else>come back soon :)</p>
	</main>
</template>

<style lang="scss">
#posts > :first-of-type {
	padding-top: 0;
}

#posts > * {
	padding: $half-spacing-unit 0;
	border-bottom: 0.125rem solid;
}

#posts > :last-of-type {
	padding-bottom: 0;
	border-bottom: none;
}
</style>
