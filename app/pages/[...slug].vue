<script setup lang="ts">
import { MarkdownDocument } from '@comark/vue'

const path = toRaw(useRoute().path);

</script>

<template>
	<StaticMd :path="path" />
</template>


<!-- <template>
	<template v-if="page">
		<Title>{{ page.title }}</Title>
		<template v-if="!!page.body">
			<StaticMarkdownRenderer :path="page.path" />
		</template>
	</template>
	<template v-else>
		<NotFound />
	</template>
</template> -->
