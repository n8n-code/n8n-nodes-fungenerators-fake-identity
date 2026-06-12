import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { fakeIdentityDescription } from './resources/fake-identity';

export class FungeneratorsFakeIdentity implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Fungenerators Fake Identity',
                name: 'N8nDevFungeneratorsFakeIdentity',
                icon: { light: 'file:./fungenerators-fake-identity.svg', dark: 'file:./fungenerators-fake-identity.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Generate random fake identities. Subscribe here.',
                defaults: { name: 'Fungenerators Fake Identity' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevFungeneratorsFakeIdentityApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Fake Identity",
					"value": "Fake Identity",
					"description": "Fake Identity Generation API"
				}
			],
			"default": ""
		},
		...fakeIdentityDescription
                ],
        };
}
