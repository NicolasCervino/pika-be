import { authSettings, statusCodes } from '@/constants'
import { apiUtils } from '@/utils'
import { cookies } from 'next/headers'
import { Endpoint, PayloadRequest } from 'payload'
import { usersMessages } from './messages'

/**
 * Login endpoint for admin panel
 * Handles authentication for admin users only
 * @param req - Payload request object
 * @returns Response with authentication result
 */
const loginEndpoint = {
  path: '/login',
  method: 'post',
  handler: async (req: PayloadRequest) => {
    try {
      const body = await apiUtils.parseRequestBody(req)
      const { email, password, rememberMe } = body as {
        email: string
        password: string
        rememberMe: boolean
      }

      const result = await req.payload.login({
        collection: 'users',
        data: { email, password },
        req,
      })

      if (result?.token) {
        const cookieStore = await cookies()
        cookieStore.set('payload-token', result.token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          maxAge: rememberMe ? authSettings.tokenExpiration : undefined,
          sameSite: 'lax',
          path: '/',
        })
      }

      return apiUtils.createSuccessResponse(result, req)
    } catch {
      return apiUtils.createErrorResponse(
        usersMessages.errors.unauthorized,
        statusCodes.unauthorized,
        req,
      )
    }
  },
}

/**
 * Frontend login endpoint
 * Handles authentication for all user types (admin, accountant, customer)
 * @param req - Payload request object
 * @returns Response with authentication result
 */
const feLoginEndpoint = {
  path: '/fe-login',
  method: 'post',
  handler: async (req: PayloadRequest) => {
    try {
      const body = await apiUtils.parseRequestBody(req)
      const { email, password, rememberMe } = body as {
        email: string
        password: string
        rememberMe: boolean
      }

      const result = await req.payload.login({
        collection: 'users',
        data: { email, password },
        req,
      })

      // Include cookieDuration in response for frontend
      const response = {
        ...result,
        cookieDuration: rememberMe ? authSettings.tokenExpiration : undefined,
      }

      return apiUtils.createSuccessResponse(response, req)
    } catch {
      return apiUtils.createErrorResponse(
        usersMessages.errors.unauthorized,
        statusCodes.unauthorized,
        req,
      )
    }
  },
}

/**
 * Logout endpoint
 * Handles user logout and token cleanup
 * @param req - Payload request object
 * @returns Response with logout result
 */
const logoutEndpoint = {
  path: '/logout',
  method: 'post',
  handler: async (req: PayloadRequest) => {
    try {
      // Clear the authentication cookie
      const cookieStore = await cookies()
      cookieStore.delete('payload-token')

      return apiUtils.createSuccessResponse(
        { message: usersMessages.success.logoutSuccessful },
        req,
      )
    } catch {
      return apiUtils.createErrorResponse(
        usersMessages.errors.logoutFailed,
        statusCodes.internalServerError,
        req,
      )
    }
  },
}

export const userEndpoints = {
  loginEndpoint: loginEndpoint as Endpoint,
  feLoginEndpoint: feLoginEndpoint as Endpoint,
  logoutEndpoint: logoutEndpoint as Endpoint,
}
