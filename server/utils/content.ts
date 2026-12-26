import { createContent } from 'comark-content';
import fs from 'comark-content/sources/fs';
import query from 'comark-content/plugins/sql-query';
import sqlite from 'comark-content/database/sqlite-node';
import linkify from '@comark/vue/plugins/linkify';
import html_plugin from '@comark/vue/plugins/html';
import alert from '@comark/vue/plugins/alert';
import taskList from '@comark/vue/plugins/task-list';
import components from '@comark/vue/plugins/components';
import attributes from '@comark/vue/plugins/attributes';
import security from '@comark/vue/plugins/security';
import math from '@comark/plugin-katex';
import emoji from '@comark/vue/plugins/emoji';
import externalLinks from '@comark/vue/plugins/external-links';
import breaks from '@comark/vue/plugins/breaks';
import toc from '@comark/vue/plugins/toc';
import footnotes from '@comark/vue/plugins/footnotes';
import headingLinks from '@comark/vue/plugins/heading-links';
import shiki from '@comark/plugin-shiki';
import norm_rel_srcs from './normalize_relative_srcs';
import fallback_title from './fallback_title_plugin';

import light from '@shikijs/themes/github-light';
import dark from '@shikijs/themes/monokai';

import lang_js from '@shikijs/langs/js';
import lang_jsx from '@shikijs/langs/jsx';
import lang_json from '@shikijs/langs/json';
import lang_ts from '@shikijs/langs/ts';
import lang_tsx from '@shikijs/langs/tsx';
import lang_vue from '@shikijs/langs/vue';
import lang_css from '@shikijs/langs/css';
import lang_html from '@shikijs/langs/html';
import lang_bash from '@shikijs/langs/bash';
import lang_md from '@shikijs/langs/md';
import lang_mdc from '@shikijs/langs/mdc';
import lang_yaml from '@shikijs/langs/yaml';
import lang_c from '@shikijs/langs/c';
import lang_cpp from '@shikijs/langs/cpp';
import lang_csharp from '@shikijs/langs/csharp';
import lang_swift from '@shikijs/langs/swift';
import lang_py from '@shikijs/langs/py';

import {
	transformerMetaDiff,
	transformerMetaErrorLevel,
	transformerMetaFocus,
	transformerMetaHighlight,
	transformerNotationDiff,
	transformerNotationErrorLevel,
	transformerNotationFocus,
	transformerNotationHighlight,
	transformerRenderWhitespace,
	transformerRenderLineNumber,
	transformerRenderIndentGuides,
	transformerRemoveLineBreak,
} from '@shikijs/transformers';

const exclude: string[] = [];

if (!import.meta.dev) {
	exclude.push('**/*.draft.md');
}

export const content = createContent({
	source: fs('./content', {
		exclude,
		schema: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
				},
				subtitle: {
					type: 'string',
				},
				tags: {
					anyOf: [{ type: 'array', items: { type: 'string' } }, { type: 'string' }],
				},
				time: {
					anyOf: [
						{ type: 'string', format: 'date' },
						{ type: 'string', format: 'date-time' },
					],
				},
				date: {
					anyOf: [
						{ type: 'string', format: 'date' },
						{ type: 'string', format: 'date-time' },
					],
				},
			},
		},
	}),
	plugins: [
		norm_rel_srcs(),
		fallback_title(),
		query({
			database: sqlite(),
		}),
	],
	markdown: {
		plugins: [
			math(),
			linkify({
				fuzzyLink: true,
			}),
			html_plugin(),
			alert(),
			taskList(),
			components(),
			attributes(),
			security(),
			emoji(),
			externalLinks({target: '_blank'}),
			breaks(),
			toc(),
			footnotes({
				hr: false,
				// @ts-ignore
				backRef: ['icon', { name: 'ph:arrow-u-down-left-bold' }],
			}),
			headingLinks({
				tags: ['h2', 'h3', 'h4'],
				behavior: 'prepend',
				content: [['icon', { name: 'ph:link-bold' }]],
				props: { class: 'h-anc' },
			}),
			shiki({
				themes: {
					light: light,
					dark: dark,
				},
				languages: [
					lang_js,
					lang_jsx,
					lang_json,
					lang_ts,
					lang_tsx,
					lang_vue,
					lang_css,
					lang_html,
					lang_bash,
					lang_md,
					lang_mdc,
					lang_yaml,
					lang_c,
					lang_cpp,
					lang_csharp,
					lang_swift,
					lang_py,
				],
				transformers: [
					transformerMetaDiff(),
					transformerMetaErrorLevel(),
					transformerMetaFocus(),
					transformerMetaHighlight(),
					transformerNotationDiff(),
					transformerNotationErrorLevel(),
					transformerNotationFocus(),
					transformerNotationHighlight(),
					transformerRenderWhitespace(),
					// transformerRenderLineNumber(),
					transformerRenderIndentGuides(),
					transformerRemoveLineBreak(),
				],
			}),
		],
	},
});

content.init();

if (import.meta.dev) content.watch();
