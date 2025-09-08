import { headersWithCors, PayloadRequest } from 'payload'
import { requestUtils as baseRequestUtils } from './requests'

/**
 * API REQUEST UTILITIES
 * Functions for handling API requests and responses.
 */

const parseRequestBody = async (req: PayloadRequest): Promise<unknown> => {
  const contentType = req.headers.get('content-type') || ''

  if (contentType.includes('application/json')) {
    if (!req.json) throw new Error('JSON parsing not supported')
    return await req.json()
  } else {
    // Default to form data
    if (!req.formData) throw new Error('Form data parsing not supported')
    const formData = await req.formData()
    const payloadField = formData.get('_payload')
    let body
    if (payloadField && typeof payloadField === 'string') {
      try {
        body = JSON.parse(payloadField)
      } catch {
        body = await baseRequestUtils.getBodyFromFormData(formData)
      }
    } else {
      body = await baseRequestUtils.getBodyFromFormData(formData)
    }
    return body
  }
}

const createErrorResponse = (
  error: string | { error: string },
  status: number,
  req: PayloadRequest,
  statusText?: string,
): Response => {
  const errorMessage = typeof error === 'string' ? error : error.error

  return Response.json(
    { error: errorMessage },
    {
      status,
      statusText,
      headers: headersWithCors({ headers: new Headers(), req }),
    },
  )
}

const createSuccessResponse = (data: unknown, req: PayloadRequest): Response => {
  return Response.json(data, {
    headers: headersWithCors({ headers: new Headers(), req }),
  })
}

export const apiUtils = {
  parseRequestBody,
  createErrorResponse,
  createSuccessResponse,
}
