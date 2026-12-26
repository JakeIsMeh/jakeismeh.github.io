import { defineContentPlugin } from 'comark-content';
import { visit } from '@comark/vue/utils';
import { generatePath } from '../../utils/contentUrl';

export default defineContentPlugin(() => ({
	name: 'normalize_relative_srcs',
	setup(content) {
		content.hooks.hook('file:parsed', (ctx) => {
			visit(
				{
					frontmatter: ctx.file!.data,
					nodes: ctx.file!.nodes,
					meta: ctx.file!.meta,
				},
				(n) => {
					return (
						Array.isArray(n) &&
						Object.hasOwn(n[1], 'src') &&
						typeof n[1].src === 'string' &&
						n[1].src[0] !== '/' &&
						!URL.canParse(n[1].src)
					);
				},
				(n) => {
					// @ts-ignore
					n[1].src = ctx.file!.path + generatePath(n[1].src);
					return n;
				},
			);
		});
	},
}));
