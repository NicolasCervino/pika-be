/**
 * HTTP status codes
 */
export const statusCodes = {
  ok: 200,
  badRequest: 400,
  unauthorized: 401,
  forbidden: 403,
  notFound: 404,
  internalServerError: 500,
} as const

/**
 * User roles
 */
export const userRoles = {
  admin: 'admin',
  accountant: 'accountant',
  customer: 'customer',
} as const

/**
 * Authentication settings
 */
export const authSettings = {
  tokenExpiration: 7 * 24 * 60 * 60, // 7 days in seconds
} as const

/**
 * Collection names for relationships
 */
export const collectionNames = {
  users: 'users',
  companies: 'companies',
  media: 'media',
  categories: 'categories',
  tags: 'tags',
  tasks: 'tasks',
  documents: 'documents',
  legalDocuments: 'legal-documents',
} as const

/**
 * Query operators
 */
export const queryOperators = {
  equals: 'equals',
  in: 'in',
  notIn: 'not_in',
  exists: 'exists',
  contains: 'contains',
} as const

/**
 * Logical operators
 */
export const logicalOperators = {
  and: 'and',
  or: 'or',
} as const

/**
 * Pagination settings
 */
export const paginationSettings = {
  defaultLimit: 100,
  defaultPage: 1,
} as const

/**
 * Admin panel pagination configuration
 * Standard for all collections
 */
export const adminPaginationConfig = {
  defaultLimit: 25,
  limits: [25, 50, 100],
}
