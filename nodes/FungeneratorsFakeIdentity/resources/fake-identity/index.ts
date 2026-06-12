import type { INodeProperties } from 'n8n-workflow';

export const fakeIdentityDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Fake Identity"
					]
				}
			},
			"options": [
				{
					"name": "GET Identity Company",
					"value": "GET Identity Company",
					"action": "GET Identity Company",
					"description": "Generate full company identity",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identity/company"
						}
					}
				},
				{
					"name": "GET Identity Person",
					"value": "GET Identity Person",
					"action": "GET Identity Person",
					"description": "Generate full identity name, phone, email, address, credit card etc.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identity/person"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /identity/company",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Fake Identity"
					],
					"operation": [
						"GET Identity Company"
					]
				}
			}
		},
		{
			"displayName": "GET /identity/person",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Fake Identity"
					],
					"operation": [
						"GET Identity Person"
					]
				}
			}
		},
];
