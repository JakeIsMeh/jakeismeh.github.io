<template>
	<template v-if="!code || code.trim().length < 1">
		<DevOnly>
			<div class="devwarn">
				<p>Empty code block</p>
			</div>
		</DevOnly>
	</template>
	<div class="codeblock" v-else>
		<div class="codemeta" v-if="filename">
			<span><small>{{ $props.filename }}</small></span>
		</div>
		<pre
			:class="[$props.class, { codepad: !$props.language }]"
			:start="meta?.start"
		><slot /></pre>
		<div class="codecorner hstack">
			<span v-if="!!$props.language">
				{{ $props.language === 'text' ? 'txt' : $props.language }}
			</span>
			<CopyCodeSnippetButton v-load-client :code="code" />
		</div>
	</div>
</template>

<script setup lang="ts">
import type { ElementNode } from '@comark/vue';
import { textContent } from '@comark/vue/utils';
import CopyCodeSnippetButton from '~/components/CopyCodeSnippetButton.vue';
import { computed } from 'vue';
import { DevOnly } from '#components';

const props = withDefaults(
	defineProps<{
		__node?: ElementNode;
		language?: string;
		filename?: string;
		highlights?: number[];
		meta?: string;
		class?: string;
	}>(),
	{
		highlights: () => [],
	},
);

const meta = computed(() => {
	return props.meta ? JSON.parse(props.meta) : undefined;
});
const lang_len = computed(() =>
	props.filename ? 0 : (props.language === 'text' ? 'txt'.length : props.language?.length || 0)
);

const code = computed(() => (props.__node ? textContent(props.__node) : ''));
</script>

<style lang="scss">
@use '@/assets/shiki.scss' as *;

.codeblock {
	@extend %shiki;

	@include transition(color 0.16s, background-color 0.16s);
	color: var(--t-text);
	position: relative;
	border: 0.125rem solid;
	border-radius: $radius;
	background-color: var(--t-bg-el1);

	.codemeta {
		padding: $fourth-spacing-unit;
		border-bottom: 0.125rem solid;
	}

	.codepad {
		padding: $fourth-spacing-unit $half-spacing-unit;
	}

	pre {
		display: grid;
		background: transparent;
		padding: $fourth-spacing-unit 0;
		margin: 0;
		border: none; // override global `pre` style
		overflow-x: auto; // scroll if code block is too wide

		code {
			display: block;
			width: fit-content;
			min-width: 100%;
			line-height: 1.6;

			span.line {
				display: block;
			}
		}
		&:not(.shiki) {
			padding: $fourth-spacing-unit $fourth-spacing-unit + $eighth-spacing-unit;
		}
	}

	// class is set inside CopyCodeSnippetButton.vue!!
	.copysnippet {
		.iconify {
			width: 1.333em;
		}

		aspect-ratio: 1;
		width: fit-content;
	}

	span + .copysnippet {
		border-radius: 0 $half-radius $half-radius 0;
	}

	.codecorner {
		user-select: none;
		position: absolute;
		top: $fourth-spacing-unit - 2px;
		right: $fourth-spacing-unit - 2px;
		background-color: var(--t-pink-bg);
		color: var(--t-bg);
		border-radius: $half-radius;
		> span {
			padding: 0 $fourth-spacing-unit;
			align-content: center;
		}
	}
}
</style>

<style lang="scss" scoped>
.codeblock > :deep(pre code span.line) {
	padding-right: calc(
		1.333em + $fourth-spacing-unit + $half-spacing-unit + $fourth-spacing-unit +
			v-bind(lang_len) * 1ch
	);
}
</style>
