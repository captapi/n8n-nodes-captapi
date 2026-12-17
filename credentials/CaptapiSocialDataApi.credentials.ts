import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class CaptapiSocialDataApi implements ICredentialType {
	name = 'captapiSocialDataApi';

	displayName = 'Captapi Social Data API';

	icon: Icon = { light: 'file:captapi.svg', dark: 'file:captapi.svg' };

	documentationUrl = 'https://captapi.com/docs';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: 'Your Captapi API key. Create one at https://captapi.com/dashboard.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	// Reads the credit balance: costs 0 credits.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.captapi.com',
			url: '/v1/account/balance',
		},
	};
}
