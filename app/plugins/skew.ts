export default defineNuxtPlugin((nuxt) => {
	nuxt.hook('app:manifest:update', () => {
		reloadNuxtApp({
			force: true,
			// persistState: true,
		})
	})

	nuxt.hook('app:chunkError', () => reloadNuxtApp({ force: true }));
})
