import { defineHandler } from "nuxt/server";
import { content } from '#server/utils/content'
import { visitAsync } from "@comark/vue/utils";
import type { Node } from "@comark/vue";
import { generatePath } from '~~/utils/contentUrl';

export default defineHandler(async (e) => {
	return await content.get('/' + e.context.params?.slug);
});
