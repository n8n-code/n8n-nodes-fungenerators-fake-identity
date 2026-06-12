import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class FungeneratorsFakeIdentityApi implements ICredentialType {
        name = 'N8nDevFungeneratorsFakeIdentityApi';

        displayName = 'Fungenerators Fake Identity API';

        icon: Icon = { light: 'file:../nodes/FungeneratorsFakeIdentity/fungenerators-fake-identity.svg', dark: 'file:../nodes/FungeneratorsFakeIdentity/fungenerators-fake-identity.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Fungenerators Fake Identity API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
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


}
