import { defineHandler } from 'nuxt/server';
import { content } from '#server/utils/content';

export default defineHandler(async (e) => {
	return await content.get('/' + e.context.params?.slug);
});
