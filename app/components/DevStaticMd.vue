<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const attrs = useAttrs()

// timestamp as key for refresh
const ts = ref(0)

if (import.meta.hot) {
	import.meta.hot.on('__content:island-reload', (e) => {
		if (attrs.path === e.slug) {
			ts.value = Date.now();
		}
	})
}
</script>

<template>
	<RealStaticMd v-bind="$attrs" ref="isle" :ts>
		<slot />
	</RealStaticMd>
</template>
