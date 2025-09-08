import { NextRequest } from 'next/server'
import { loggingUtils } from './logging'

/**
 * REQUEST UTILITIES
 * Request and response handling functions for better reusability across the application
 */

/**
 * Get request body from NextRequest
 * Handles different content types and formats
 * @param req - NextRequest object
 * @returns Parsed request body
 */
const getBodyFromReq = async (req: NextRequest): Promise<Record<string, unknown>> => {
  try {
    const contentType = req.headers.get('content-type') || ''

    if (contentType.includes('application/json')) {
      return await req.json()
    }

    if (contentType.includes('application/x-www-form-urlencoded')) {
      const formData = await req.formData()
      const body: Record<string, unknown> = {}

      for (const [key, value] of formData.entries()) {
        body[key] = value
      }

      return body
    }

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData()
      const body: Record<string, unknown> = {}

      for (const [key, value] of formData.entries()) {
        body[key] = value
      }

      return body
    }

    // Fallback: try to get text content
    const text = await req.text()
    if (text) {
      try {
        return JSON.parse(text)
      } catch {
        return { raw: text }
      }
    }

    return {}
  } catch (error) {
    loggingUtils.logOperation({
      message: 'getBodyFromReq_error',
      error: error instanceof Error ? error : new Error(String(error)),
    })
    return {}
  }
}

/**
 * Get form data from NextRequest
 * Specifically handles multipart/form-data requests
 * @param req - NextRequest object
 * @returns FormData object
 */
const getFormDataFromReq = async (req: NextRequest): Promise<FormData> => {
  try {
    return await req.formData()
  } catch (error) {
    loggingUtils.logOperation({
      message: 'getFormDataFromReq_error',
      error: error instanceof Error ? error : new Error(String(error)),
    })
    return new FormData()
  }
}

/**
 * Get body from FormData
 * Converts FormData to a plain object
 * @param formData - FormData object
 * @returns Plain object with form data
 */
const getBodyFromFormData = (formData: FormData): Record<string, unknown> => {
  const body: Record<string, unknown> = {}

  try {
    for (const [key, value] of formData.entries()) {
      body[key] = value
    }
  } catch (error) {
    loggingUtils.logOperation({
      message: 'getBodyFromFormData_error',
      error: error instanceof Error ? error : new Error(String(error)),
    })
  }

  return body
}

/**
 * Centralized utils object for Requests collection
 * Provides access to all utility functions through a single import
 */
export const requestUtils = {
  getBodyFromReq,
  getFormDataFromReq,
  getBodyFromFormData,
}
