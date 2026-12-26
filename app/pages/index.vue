<script setup>
import IconExtLink from '~/components/IconExtLink.vue';
import { definePageMeta } from '#app/composables/pages';
import { NuxtImg, NuxtLink, Icon } from '#components';

definePageMeta({ layout: 'blank' });
</script>

<template>
	<main class="main vstack">
		<NuxtImg
			src="https://avatars.githubusercontent.com/JakeIsMeh"
			alt="profile picture: a drawing of a cat lying down on a whale plushie"
			class="pfp"
		/>
		<div class="spacer"></div>
		<h1>
			<NuxtLink href="/">JakeIsMeh</NuxtLink>
		</h1>
		<div class="spacer"></div>
		<p>
			<NuxtLink href="/about" class="nav-link">about</NuxtLink>
		</p>
		<p>
			<NuxtLink href="/projects" class="nav-link">projects</NuxtLink>
		</p>
		<p>
			<NuxtLink href="/musings" class="nav-link">musings</NuxtLink>
		</p>
		<div class="spacer"></div>
		<p class="icon-link">
			<a href="https://gitlab.com/JakeIsMeh" class="nav-link" target="_blank" rel="nofollow">
				<Icon name="ph:gitlab-logo-simple-bold" />
				gitlab
				<IconExtLink />
			</a>
		</p>
		<p class="icon-link">
			<a href="https://github.com/JakeIsMeh" class="nav-link" target="_blank" rel="nofollow">
				<Icon name="ph:github-logo-bold" />
				github
				<IconExtLink />
			</a>
		</p>
	</main>
</template>

<style lang="scss" scoped>
.main {
	flex: 1;
	align-items: flex-start;
	justify-content: center;
	font-size: 1.66em;
	padding: $half-spacing-unit 0;
	margin: 0 auto;
}

h1 > a {
	text-decoration: none;

	&,
	&:visited {
		@include transition(color 0.16s);
		color: var(--t-text);
	}

	&:hover,
	&:focus {
		background-color: unset;
		color: var(--t-text);
	}
}

.spacer {
	height: 1em;
}

a.nav-link {
	font-size: 1.25em;
	display: inline-flex;
	vertical-align: middle;
	align-items: center;
	color: var(--t-text);
	line-height: $base-line-height;
	@include transition(color 0.16s, background-color 0.16s);
	padding: 0 0.25em;
	margin: 0 -0.25em; // reset margin.scss

	.iconify:first-child {
		margin-right: 0.2em;
	}
}

a.nav-link:hover,
a.nav-link:focus {
	color: var(--t-bg);
	background-color: var(--t-text);
}

p.icon-link {
	margin: 0 -1.45em;
}

.pfp {
	align-self: center;
	width: 10em;
	height: 10em;
	border: 0.125rem solid;
	margin: 0 0.25em;
	// border-radius: $radius;
	background-color: var(--t-pink);
}
</style>
