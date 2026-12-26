import { defineNuxtPlugin } from '#app/nuxt';
import { useHead } from '#app/composables/head';

export default defineNuxtPlugin(() => {
	useHead({
		titleTemplate: (title) => {
			return title ? `${title} | JakeIsMeh` : 'JakeIsMeh';
		},
	});
});
