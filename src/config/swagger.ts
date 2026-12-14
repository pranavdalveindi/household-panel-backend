export const swaggerSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Household Panel API',
    version: '1.0.0',
    description:
      'REST API for the Indirex Household Panel (Auth, Panel Analytics, Demographics, Viewership, Payments & Incentives, and Admin User Management).',
  },
  servers: [
    {
      url: '/',
      description: 'Current server',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  security: [{ bearerAuth: [] }],
  tags: [
    { name: 'Health', description: 'Service health check' },
    { name: 'Auth', description: 'Authentication & session endpoints' },
    { name: 'Panel', description: 'Panel summary, quotas, demographics, viewership, and updates' },
    { name: 'Payments', description: 'Household payments & monthly incentive endpoints' },
    { name: 'Admin Users', description: 'User management (admin)' },
  ],
  paths: {
    '/health': {
      get: {
        tags: ['Health'],
        summary: 'Health check',
        security: [],
        responses: {
          '200': { description: 'API is healthy' },
        },
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Login with email and password',
        security: [],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Authenticated session with access & refresh tokens' },
          '401': { description: 'Invalid credentials' },
        },
      },
    },
    '/api/auth/refresh': {
      post: {
        tags: ['Auth'],
        summary: 'Refresh access token',
        security: [],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['refreshToken'],
                properties: { refreshToken: { type: 'string' } },
              },
            },
          },
        },
        responses: {
          '200': { description: 'New access token' },
          '401': { description: 'Invalid or expired refresh token' },
        },
      },
    },
    '/api/auth/me': {
      get: {
        tags: ['Auth'],
        summary: 'Get current authenticated user',
        responses: {
          '200': { description: 'Current user profile' },
          '401': { description: 'Unauthorized' },
        },
      },
    },
    '/api/auth/logout': {
      post: {
        tags: ['Auth'],
        summary: 'Logout current session',
        responses: {
          '200': { description: 'Logged out' },
        },
      },
    },
    '/api/panel/summary': {
      get: {
        tags: ['Panel'],
        summary: 'Get panel summary, regional matrix, and breakdowns',
        responses: { '200': { description: 'Panel summary' } },
      },
    },
    '/api/panel/heatmap': {
      get: {
        tags: ['Panel'],
        summary: 'Get SEC × MOSR heatmap cells',
        responses: { '200': { description: 'Heatmap data' } },
      },
    },
    '/api/panel/region/{regionCode}': {
      get: {
        tags: ['Panel'],
        summary: 'Get SEC × MOSR breakdown for a single region',
        parameters: [
          {
            name: 'regionCode',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          '200': { description: 'Region breakdown' },
          '404': { description: 'Region not found' },
        },
      },
    },
    '/api/panel/unclassified': {
      get: {
        tags: ['Panel'],
        summary: 'Get unclassified live households',
        responses: { '200': { description: 'Unclassified households' } },
      },
    },
    '/api/panel/updates': {
      get: {
        tags: ['Panel'],
        summary: 'Get panel lifecycle updates (e.g. DEINSTALLED)',
        responses: { '200': { description: 'Lifecycle updates' } },
      },
    },
    '/api/panel/demographics': {
      get: {
        tags: ['Panel'],
        summary: 'Get age and gender demographics breakdown',
        responses: { '200': { description: 'Demographics summary' } },
      },
    },
    '/api/panel/viewership': {
      get: {
        tags: ['Panel'],
        summary: 'Get image & audio viewership statuses',
        parameters: [
          {
            name: 'window',
            in: 'query',
            schema: { type: 'string', enum: ['24h', '7d', '30d', 'all'], default: '24h' },
          },
          {
            name: 'refresh',
            in: 'query',
            schema: { type: 'boolean', default: false },
          },
        ],
        responses: { '200': { description: 'Viewership summary' } },
      },
    },
    '/api/panel/payments': {
      get: {
        tags: ['Payments'],
        summary: 'Get all household payment details from hh_payment_details',
        responses: { '200': { description: 'Array of payment rows' } },
      },
    },
    '/api/panel/payments/hhids': {
      get: {
        tags: ['Payments'],
        summary: 'Get distinct HHIDs from hh_payment_info',
        responses: { '200': { description: 'Array of { hhid, name_surname }' } },
      },
    },
    '/api/panel/payments/{id}': {
      patch: {
        tags: ['Payments'],
        summary: 'Update household payment info & incentive/bonus/quarterly values',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Household ID (hhid) or record UUID',
            schema: { type: 'string' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name_surname: { type: 'string', nullable: true },
                  mode_of_payment: { type: 'string', nullable: true },
                  bank_acc_no: { type: 'string', nullable: true },
                  passport_number: { type: 'string', nullable: true },
                  incentive: { type: 'number', nullable: true },
                  one_time_bonus: { type: 'number', nullable: true },
                  quarterly_performance: { type: 'number', nullable: true },
                },
              },
            },
          },
        },
        responses: { '200': { description: 'Updated payment values' } },
      },
    },
    '/api/panel/incentives': {
      get: {
        tags: ['Payments'],
        summary: 'Get monthly incentive rows from hh_incentive_payments',
        parameters: [
          { name: 'hhid', in: 'query', schema: { type: 'string' } },
          { name: 'year', in: 'query', schema: { type: 'integer' } },
        ],
        responses: { '200': { description: 'Array of hh_incentive_payments rows' } },
      },
      post: {
        tags: ['Payments'],
        summary: 'Upsert monthly incentive amount into hh_incentive_payments',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['hhid', 'year', 'month'],
                properties: {
                  hhid: { type: 'string' },
                  year: { type: 'integer', example: 2026 },
                  month: {
                    type: 'string',
                    enum: ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'],
                  },
                  amount: { type: 'number', nullable: true, example: 1000 },
                },
              },
            },
          },
        },
        responses: { '200': { description: 'Upserted hh_incentive_payments row' } },
      },
    },
    '/api/admin/users': {
      get: {
        tags: ['Admin Users'],
        summary: 'List all users',
        responses: { '200': { description: 'Array of users' } },
      },
      post: {
        tags: ['Admin Users'],
        summary: 'Create a new user',
        responses: { '201': { description: 'User created' } },
      },
    },
    '/api/admin/users/{id}': {
      patch: {
        tags: ['Admin Users'],
        summary: 'Update user details',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { '200': { description: 'User updated' } },
      },
      delete: {
        tags: ['Admin Users'],
        summary: 'Delete user',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { '200': { description: 'User deleted' } },
      },
    },
  },
}
