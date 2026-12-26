<script setup lang="ts">
import { Math as ComarkMath } from '@comark/plugin-katex/vue';

defineOptions({
	inheritAttrs: false,
});

const props = defineProps<{
	content: string;
}>();
</script>

<template>
	<ComarkMath :content="props.content" v-bind="$attrs" class="katex-font" />
</template>

<style>
@import '@comark/plugin-katex/katex.css';
</style>
