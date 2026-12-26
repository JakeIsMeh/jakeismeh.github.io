import { defineContentPlugin } from 'comark-content';
import { visit } from '@comark/vue/utils';
import { textContent } from '@comark/vue/utils';

export default defineContentPlugin(() => ({
	name: 'fallback_title',
	setup(content) {
		content.hooks.hook('file:parsed', (ctx) => {
			visit(
				// @ts-ignore
				{
					frontmatter: ctx.file!.data,
					nodes: ctx.file!.nodes,
					meta: ctx.file!.meta,
				},
				(n) => {
					return (
						!ctx.file!.data?.title && Array.isArray(n) && n.length > 0 && n[0] === 'h1'
					);
				},
				(n) => {
					ctx.file!.data.title = textContent(n);
				},
			);
		});
	},
}));
