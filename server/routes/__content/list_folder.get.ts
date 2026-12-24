import { defineHandler } from 'nuxt/server';
import { content } from '#server/utils/content'

export default defineHandler(async (e) => {
	const q = content
		.query()
		.where('path', 'LIKE', '/musings/%');

	if (!import.meta.dev) {
		q.where('meta.stem', 'NOT LIKE', '%.draft%');
	}

	q.order('data.time', 'DESC')
		.order('data.date', 'DESC')
		.order('data.tags', 'ASC')
		.order('data.subtitle', 'ASC')
		.order('data.title', 'ASC');

	return await q.all();
});
