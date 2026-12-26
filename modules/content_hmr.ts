// modules/content-hmr.ts
import { defineNuxtModule } from 'nuxt/kit';
import { generatePath } from '~~/utils/contentUrl';

export default defineNuxtModule({
	meta: {
		name: 'content-island-hmr',
	},
	setup(_options, nuxt) {
		if (!nuxt.options.dev) return;

		nuxt.hook('components:extend', (components) => {
			const target = components.find((c) => c.pascalName === 'StaticMd')
			if (target) {
				// 1. Register the original .server.vue under an internal name
				components.push({
					...target,
					pascalName: 'RealStaticMd',
					kebabName: 'real-static-md',
					mode: 'server',
				});

				// 2. Point the public name to the dev wrapper
				target.filePath = '~/components/DevStaticMd.vue';
				target.mode = 'all';
			}
		})

		nuxt.hook('vite:serverCreated', (viteServer) => {
			viteServer.watcher.add('./content');
			viteServer.watcher.on('all', (event, file) => {
				if (
					(event === 'change' || event === 'unlink' || event === 'add') &&
					file.endsWith('.md')
				) {
					let slug = generatePath(file)
					slug = slug.replace('/content', '');
					if (slug.endsWith('index.md')) {
						slug = slug.slice(0, (slug.length - '/index.md'.length));
					}

					viteServer.ws.send({
						type: 'custom',
						event: '__content:island-reload',
						data: { slug },
					});
				}
			});
		});
	},
});
