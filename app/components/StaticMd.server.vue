<script setup lang="ts">
import { MarkdownDocument } from '@comark/vue';
import { Math } from '@comark/plugin-katex/vue';
import { Icon, ProsePre } from '#components';
import { useFetch } from '#app/composables/fetch';
import { createError } from '#app/composables/error';

defineOptions({
	inheritAttrs: false,
});

const props = defineProps<{
	path: string;
	class?: string;
}>();

const { data: doc, error } = await useFetch('/__content/doc' + props.path);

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
	<article :class="props.class">
		<MarkdownDocument
			:value="doc!"
			v-bind="$attrs"
			:components="{ math: Math, icon: Icon, pre: ProsePre }"
		/>
	</article>
</template>

<style lang="scss" scoped>
// oxfmt-ignore
article:deep() {
	:not(div:first-child) {
		h1,
		h2,
		h3,
		h4,
		h5,
		h6 {
			padding-top: $half-spacing-unit;
		}
	}

	a[aria-describedby='footnote-label'] {
		margin-left: 0; // reset link margin
	}

	.footnotes {
		// font-size: 0.85em;
		border: 0.125rem solid;
		// border-radius: $radius;
		background-color: var(--t-bg-el1);
		padding: $half-spacing-unit;

		a[data-footnote-backref] {
			margin-left: 0; // reset link margin
			font-family: initial;
		}

		h2:first-child {
			padding-top: 0;
		}
	}

	h1,
	h2,
	h3,
	h4,
	h5,
	h6 {
		padding-bottom: $eighth-spacing-unit;
	}

	// paragraphs with only math
	// p>span.katex:only-child {
	//     display: block;
	//     text-align: center;
	//     width: 100%
	// }

	// .katex-display>.katex {
	//     white-space: normal
	// }

	// /* Add space between broken lines: */
	// .katex-display>.base {
	//     margin: 0.25em 0
	// }

	// /* Compensate by reducing space around display math */
	// .katex-display {
	//     margin: 0.5em 0;
	//     overflow: auto hidden;
	// }

	.katex {
		text-align: center;
	}

	// math blocks (```math)
	// article>span.katex {
	//     display: block;
	//     width: 100%;
	//     text-align: center;

	//     &>span.katex-html {
	//         display: block;
	//         width: 100%;
	//         text-align: center;

	//         &>span.base {
	//             margin: 0 auto;
	//             display: flex;
	//             flex-direction: column;
	//             gap: $quarter-spacing-unit;
	//             text-align: center;

	//             &>span.strut {
	//                 display: none;
	//             }

	//             &>span.mord {
	//                 display: block;
	//                 text-align: center;
	//                 width: 100%
	//             }
	//         }
	//     }
	// }
}
</style>
