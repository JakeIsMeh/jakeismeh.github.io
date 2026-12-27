<script setup lang="ts">
import 'assets/app.scss';
import type { NuxtError } from '#app';
import { clearError } from '#app/composables/error';
import { NuxtLoadingIndicator, NuxtLayout, NuxtErrorBoundary } from '#components';

const props = defineProps<{
	error?: NuxtError,
}>();

const handleError = () => clearError({ redirect: '/' });
</script>

<template>
	<NuxtLoadingIndicator color="var(--t-pink-bg)" />
	<NuxtErrorBoundary>
		<NuxtLayout>
			<template v-if="props.error?.status === 404">
				<NotFound />
			</template>
			<h1 v-else>{{ props.error?.status }}</h1>
			<p>{{ props.error?.statusText }}</p>
			<code>{{ props.error?.message }}</code>
		</NuxtLayout>
	</NuxtErrorBoundary>
</template>
