import { createContent } from 'comark-content'
import fs from 'comark-content/sources/fs'
import query from 'comark-content/plugins/sql-query'
import sqlite from 'comark-content/database/sqlite-node'
import linkify from '@comark/vue/plugins/linkify'
import html from '@comark/vue/plugins/html'
import alert from '@comark/vue/plugins/alert'
import taskList from '@comark/vue/plugins/task-list'
import components from '@comark/vue/plugins/components'
import attributes from '@comark/vue/plugins/attributes'
import security from '@comark/vue/plugins/security'
import math from '@comark/plugin-katex'
import emoji from '@comark/vue/plugins/emoji'
import externalLinks from '@comark/vue/plugins/external-links'
import breaks from '@comark/vue/plugins/breaks'
import toc from '@comark/vue/plugins/toc'
import footnotes from '@comark/vue/plugins/footnotes'
import headingLinks from '@comark/vue/plugins/heading-links'
import shiki from '@comark/plugin-shiki'
import norm_rel_srcs from './normalize_relative_srcs'
import fallback_title from './fallback_title_plugin'

const exclude: string[] = [];

if (!import.meta.dev) {
	exclude.push('**/*.draft.md')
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
					anyOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'string' },
					],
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
		}
	}),
	plugins: [
		norm_rel_srcs(), fallback_title(), query({
			database: sqlite(),
		}),
	],
	markdown: {
		plugins: [
			linkify(),
			html(),
			alert(),
			taskList(),
			components(),
			attributes(),
			security(),
			math(),
			emoji(),
			externalLinks(),
			breaks(),
			toc(),
			footnotes({
				hr: false,
			}),
			headingLinks({
				behavior: 'prepend',
			}),
			shiki(),
		],
	},
});

content.init();

if (import.meta.dev) content.watch();
