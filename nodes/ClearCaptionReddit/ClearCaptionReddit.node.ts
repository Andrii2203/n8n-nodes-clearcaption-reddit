import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

// Search all of Reddit by keyword without a Reddit account (runs on Apify, $1.50 per 1,000 unique posts on the Free plan).
// The synchronous Apify endpoint waits up to 5 minutes: keep Days small (1–3) per execution; schedule the workflow daily.
const ACTOR_URL = '/acts/clearcaption~reddit-search/run-sync-get-dataset-items';
const list = '={{ $value.split(",").map(s => s.trim()).filter(Boolean) }}';

export class ClearCaptionReddit implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ClearCaption Reddit',
		name: 'clearCaptionReddit',
		icon: { light: 'file:../../icons/clearcaption.svg', dark: 'file:../../icons/clearcaption.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{ $parameter["searchQueries"] }}',
		description: 'Search all of Reddit by keyword, without a Reddit account or API key',
		defaults: { name: 'ClearCaption Reddit' },
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [{ name: 'clearCaptionRedditApi', required: true }],
		requestDefaults: {
			baseURL: 'https://api.apify.com/v2',
			headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
		},
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				default: 'search',
				options: [
					{ name: 'Search Posts', value: 'search', action: 'Search reddit posts', routing: { request: { method: 'POST', url: ACTOR_URL, timeout: 300000 } } },
				],
			},
			{
				displayName: 'Search Queries',
				name: 'searchQueries',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'looking for a crm, alternative to zapier',
				description: 'Keywords or phrases separated by commas. A post matching several is returned once, with all matched queries.',
				routing: { send: { type: 'body', property: 'searchQueries', value: list } },
			},
			{
				displayName: 'Match',
				name: 'match',
				type: 'options',
				default: 'all',
				options: [
					{ name: 'All Words', value: 'all' },
					{ name: 'Exact Phrase', value: 'phrase' },
				],
				routing: { send: { type: 'body', property: 'match' } },
			},
			{
				displayName: 'Subreddits',
				name: 'subreddits',
				type: 'string',
				default: '',
				placeholder: 'SaaS, startups',
				description: 'Optional. Limit to these subreddits (comma separated, without r/). Empty = all of Reddit.',
				routing: { send: { type: 'body', property: 'subreddits', value: '={{ $value ? $value.split(",").map(s => s.trim().replace(/^r\\//, "")).filter(Boolean) : undefined }}' } },
			},
			{
				displayName: 'Days Back',
				name: 'days',
				type: 'number',
				default: 1,
				typeOptions: { minValue: 1, maxValue: 30 },
				description: 'Posts from the last N days. The node waits up to 5 minutes for the run, so keep it at 1–3 days and schedule the workflow; for longer ranges use the Apify node with an async run.',
				routing: { send: { type: 'body', property: 'days' } },
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				default: 'new',
				options: [
					{ name: 'Newest', value: 'new' },
					{ name: 'Most Upvoted', value: 'top' },
					{ name: 'Most Comments', value: 'comments' },
				],
				routing: { send: { type: 'body', property: 'sort' } },
			},
			{
				displayName: 'Max Posts per Query',
				name: 'maxItems',
				type: 'number',
				default: 100,
				typeOptions: { minValue: 1 },
				routing: { send: { type: 'body', property: 'maxItems' } },
			},
			{
				displayName: 'Include NSFW',
				name: 'includeNsfw',
				type: 'boolean',
				default: false,
				routing: { send: { type: 'body', property: 'includeNsfw' } },
			},
		],
	};
}
