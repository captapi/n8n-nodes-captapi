import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { operationProperties } from './operations.generated';

export class CaptapiSocialData implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Captapi Social Data',
		name: 'captapiSocialData',
		icon: { light: 'file:captapi.svg', dark: 'file:captapi.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description:
			'Public data from YouTube, TikTok, X and the Google ad library: transcripts, AI summaries, comments, channel and profile stats, search and competitor ads',
		defaults: {
			name: 'Captapi Social Data',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'captapiSocialDataApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.captapi.com',
			headers: {
				Accept: 'application/json',
			},
		},
		properties: operationProperties,
	};
}
