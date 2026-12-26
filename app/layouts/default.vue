<script setup lang="ts">
import Navbar from '~/components/Navbar.vue';
import Footer from '~/components/Footer.vue';
</script>

<template>
	<Navbar />
	<main class="main">
		<slot />
	</main>
	<Footer />
</template>

<style lang="scss" scoped>
main.main {
	flex: 1; // short for `1 1 0`
	display: block;
}

@include media-query($on-laptop + $spacing-unit) {
	:global(#__nuxt) {
		margin: 0 $half-spacing-unit;
	}
}
</style>
