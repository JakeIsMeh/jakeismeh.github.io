<script setup>
import 'assets/app.scss';
import {
	NuxtRouteAnnouncer,
	NuxtLoadingIndicator,
	NuxtPage,
	NuxtErrorBoundary,
	NuxtLayout,
} from '#components';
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
					<template v-if="error.status === 404">
						<NotFound />
					</template>
					<pre v-else>{{ error }}</pre>
				</template>
			</NuxtErrorBoundary>
		</NuxtLayout>
		<template #error="{ error, clearBoundaryError }">
			<template v-if="error.status === 404">
				<NotFound />
			</template>
			<pre>{{ error }}</pre>
		</template>
	</NuxtErrorBoundary>
</template>
