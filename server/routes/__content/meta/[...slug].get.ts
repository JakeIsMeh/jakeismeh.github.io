import { defineHandler } from 'nuxt/server';
import { content } from '#server/utils/content';

export default defineHandler(async (e) => {
	const res = await content.get('/' + e.context.params?.slug);

	if (res?.meta) {
		delete res.meta;
	}

	if (res?.nodes) {
		const len = res?.nodes.length;
		delete res.nodes;
		res.nodes = { length: len };
	}

	return res;
});
