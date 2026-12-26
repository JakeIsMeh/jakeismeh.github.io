<script setup>
import 'assets/app.scss';
import {
	NuxtRouteAnnouncer,
	NuxtLoadingIndicator,
	NuxtPage,
	NuxtErrorBoundary,
	NuxtLayout,
} from '#components';
// import "assets/prose_hoisted.scss"
// defineOgImage('template')
</script>

<template>
	<NuxtRouteAnnouncer />
	<NuxtLoadingIndicator color="var(--t-pink-bg)" />
	<NuxtErrorBoundary>
		<NuxtLayout>
			<NuxtErrorBoundary>
				<NuxtPage />
				<template #error="{ error, clearBoundaryError }">
					<pre>{{ error }}</pre>
				</template>
			</NuxtErrorBoundary>
		</NuxtLayout>
		<template #error="{ error, clearBoundaryError }">
			<pre>{{ error }}</pre>
		</template>
	</NuxtErrorBoundary>
</template>
