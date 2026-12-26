import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineNuxtModule, addVitePlugin, createResolver } from '@nuxt/kit';

const VIRTUAL_ID = 'virtual:island-styles';
const RESOLVED_ID = '\0' + VIRTUAL_ID;

function isTargetVueFile(filename: string): boolean {
	return filename.endsWith('.vue') && !filename.endsWith('.server.vue');
}

function collectVueFiles(dir: string): string[] {
	if (!existsSync(dir)) return [];
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const fullPath = resolve(dir, entry.name);
		if (entry.isDirectory()) return collectVueFiles(fullPath);
		return isTargetVueFile(entry.name) ? [fullPath] : [];
	});
}

export default defineNuxtModule({
	meta: {
		name: 'island-styles',
		configKey: 'islandStyles',
	},
	defaults: {
		dir: 'components',
	},
	setup(options, nuxt) {
		const resolver = createResolver(nuxt.options.srcDir);
		const targetDir = resolver.resolve(options.dir);

		nuxt.options.css.push(VIRTUAL_ID);

		addVitePlugin({
			name: 'nuxt-island-style-collector',
			resolveId(id) {
				if (id === VIRTUAL_ID) return RESOLVED_ID;
			},
			load(id) {
				if (id !== RESOLVED_ID) return;

				const imports: string[] = [];
				for (const file of collectVueFiles(targetDir)) {
					this.addWatchFile(file);

					const source = readFileSync(file, 'utf-8');
					const styleTags = [...source.matchAll(/<style\b([^>]*)>/gi)];

					styleTags.forEach((match, index) => {
						const attrs = match[1] || '';
						const isScoped = /\bscoped\b/i.test(attrs);
						const langMatch = attrs.match(/\blang=["']?(\w+)["']?/i);
						const lang = langMatch ? langMatch[1] : 'css';

						const query = [
							'vue',
							'type=style',
							`index=${index}`,
							isScoped ? 'scoped=true' : '',
							`lang.${lang}`,
						]
							.filter(Boolean)
							.join('&');

						imports.push(`import "${file.replace(/\\/g, '/')}?${query}";`);
					});
				}

				return imports.join('\n');
			},
			configureServer(server) {
				const invalidateVirtualModule = (file: string) => {
					const normalized = resolve(file);
					if (!normalized.startsWith(targetDir) || !isTargetVueFile(normalized)) return;

					const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
					if (mod) {
						server.moduleGraph.invalidateModule(mod);
						server.ws.send({ type: 'full-reload' });
					}
				};

				server.watcher.on('add', invalidateVirtualModule);
				server.watcher.on('unlink', invalidateVirtualModule);
				server.watcher.on('change', invalidateVirtualModule);
			},
		});
	},
});
