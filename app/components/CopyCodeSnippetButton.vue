<script setup lang="ts">
import { useClipboard } from '@vueuse/core';
import { Icon } from '#components';

const props = defineProps({
	code: {
		type: String,
		default: '',
	},
});

const { copy, copied } = useClipboard();
</script>

<template>
	<button @click="copy($props.code ?? '')" class="copysnippet">
		<Icon :name="copied ? 'ph:check-bold' : 'ph:clipboard-bold'" />
	</button>
</template>
