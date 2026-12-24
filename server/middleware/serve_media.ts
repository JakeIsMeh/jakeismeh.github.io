import fs from 'node:fs';
import { globby } from 'globby';
import { generatePath } from '~~/utils/contentUrl.dev';
import { defineHandler } from 'nuxt/server';
import mime from 'mime';

export default defineHandler(async (e) => {
	if (
		(e.req.method === 'GET' || e.req.method === 'HEAD') &&
		!['/_', '/api'].some((x) => e.url.pathname.startsWith(x)) &&
		true
	) {
		const cwd = process.cwd();

		const files = await globby(['content/**/*'], { cwd: cwd!, ignore: ['**/*.md'] });
		const hoisted_path = '/content' + e.url.pathname;
		for (const file of files) {
			if (generatePath(file) === hoisted_path) {
				e.res.headers.set('Content-Type', mime.getType(file) ?? '');
				e.res.headers.set('Cache-Control', 'no-store'); // prerendering only
				return fs.readFileSync(cwd + '/' + file);
			}
		}
	}
});
