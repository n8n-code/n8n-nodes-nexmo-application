import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Retrieve Applications",
					"value": "Retrieve Applications",
					"action": "Retrieve all Applications",
					"description": "You use a `GET` request to retrieve details of all applications associated with your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/"
						}
					}
				},
				{
					"name": "Create Application",
					"value": "Create Application",
					"action": "Create Application",
					"description": "You use a `POST` request to create a new application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/"
						}
					}
				},
				{
					"name": "Delete Application",
					"value": "Delete Application",
					"action": "Destroy Application",
					"description": "You use a `DELETE` request to delete a single application.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"app_id\"]}}"
						}
					}
				},
				{
					"name": "Retrieve Application",
					"value": "Retrieve Application",
					"action": "Retrieve Application",
					"description": "You use a `GET` request to retrieve details about a single application.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"app_id\"]}}"
						}
					}
				},
				{
					"name": "Update Application",
					"value": "Update Application",
					"action": "Update Application",
					"description": "You use a `PUT` request to update an existing application.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/{{$parameter[\"app_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Applications"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "api_key",
			"required": true,
			"description": "You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Applications"
					]
				}
			}
		},
		{
			"displayName": "Api Secret",
			"name": "api_secret",
			"required": true,
			"description": "You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api_secret",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Applications"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"description": "Set the number of items returned on each call to this endpoint. The default is 10 records.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Applications"
					]
				}
			}
		},
		{
			"displayName": "Page Index",
			"name": "page_index",
			"description": "Set the offset from the first page. The default value is `0`.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_index",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Applications"
					]
				}
			}
		},
		{
			"displayName": "POST /",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Answer Method",
			"name": "answer_method",
			"type": "string",
			"default": "GET",
			"description": "The HTTP method used to make the request to `answer_url`. The default value is `GET`.",
			"routing": {
				"send": {
					"property": "answer_method",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Answer Url",
			"name": "answer_url",
			"type": "string",
			"default": "https://example.com/webhooks/answer",
			"description": "The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.",
			"routing": {
				"send": {
					"property": "answer_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Api Key",
			"name": "api_key",
			"type": "string",
			"default": "ap1k3y",
			"description": "You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"routing": {
				"send": {
					"property": "api_key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Api Secret",
			"name": "api_secret",
			"type": "string",
			"default": "230e6cf0709417176df1b4fc1e083adc",
			"description": "You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"routing": {
				"send": {
					"property": "api_secret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Event Method",
			"name": "event_method",
			"type": "string",
			"default": "POST",
			"description": "The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.",
			"routing": {
				"send": {
					"property": "event_method",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Event Url",
			"name": "event_url",
			"type": "string",
			"default": "https://example.com/webhooks/event",
			"description": "Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.",
			"routing": {
				"send": {
					"property": "event_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Inbound Method",
			"name": "inbound_method",
			"type": "string",
			"default": "POST",
			"description": "The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.",
			"routing": {
				"send": {
					"property": "inbound_method",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Inbound Url",
			"name": "inbound_url",
			"type": "string",
			"default": "https://example.com/webhooks/inbound",
			"description": "Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.",
			"routing": {
				"send": {
					"property": "inbound_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "My Application",
			"description": "The name of your application.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Status Method",
			"name": "status_method",
			"type": "string",
			"default": "POST",
			"description": "The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.",
			"routing": {
				"send": {
					"property": "status_method",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Status Url",
			"name": "status_url",
			"type": "string",
			"default": "https://example.com/webhooks/status",
			"description": "Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.",
			"routing": {
				"send": {
					"property": "status_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "voice",
			"description": "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.",
			"options": [
				{
					"name": "Voice",
					"value": "voice"
				},
				{
					"name": "Messages",
					"value": "messages"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "DELETE /{app_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "app_id",
			"required": true,
			"description": "The ID allocated to your application by Nexmo.",
			"default": "aaaaaaaa-bbbb-cccc-dddd-0123456789ab",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "GET /{app_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Application"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "api_key",
			"required": true,
			"description": "You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Application"
					]
				}
			}
		},
		{
			"displayName": "Api Secret",
			"name": "api_secret",
			"required": true,
			"description": "You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api_secret",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Application"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "app_id",
			"required": true,
			"description": "The ID allocated to your application by Nexmo.",
			"default": "aaaaaaaa-bbbb-cccc-dddd-0123456789ab",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Retrieve Application"
					]
				}
			}
		},
		{
			"displayName": "PUT /{app_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "app_id",
			"required": true,
			"description": "The ID allocated to your application by Nexmo.",
			"default": "aaaaaaaa-bbbb-cccc-dddd-0123456789ab",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Answer Method",
			"name": "answer_method",
			"type": "string",
			"default": "GET",
			"description": "The HTTP method used to make the request to `answer_url`. The default value is `GET`.",
			"routing": {
				"send": {
					"property": "answer_method",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Answer Url",
			"name": "answer_url",
			"type": "string",
			"default": "https://example.com/webhooks/answer",
			"description": "The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.",
			"routing": {
				"send": {
					"property": "answer_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Api Key",
			"name": "api_key",
			"type": "string",
			"default": "ap1k3y",
			"description": "You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"routing": {
				"send": {
					"property": "api_key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Api Secret",
			"name": "api_secret",
			"type": "string",
			"default": "230e6cf0709417176df1b4fc1e083adc",
			"description": "You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"routing": {
				"send": {
					"property": "api_secret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Event Method",
			"name": "event_method",
			"type": "string",
			"default": "POST",
			"description": "The HTTP method used to send event information to `event_url`. The default value is POST.",
			"routing": {
				"send": {
					"property": "event_method",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Event Url",
			"name": "event_url",
			"type": "string",
			"default": "https://example.com/webhooks/event",
			"description": "Nexmo sends event information asynchronously to this URL when status changes.",
			"routing": {
				"send": {
					"property": "event_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "UpdatedApplication",
			"description": "The name of your application.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "voice",
			"description": "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
			"options": [
				{
					"name": "Voice",
					"value": "voice"
				},
				{
					"name": "Messages",
					"value": "messages"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
];
