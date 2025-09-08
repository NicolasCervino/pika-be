/**
 * Simple structured logging with levels
 */
const log = {
  info: (message: string, data?: Record<string, unknown>) => {
    console.log(`[INFO] ${message}`, {
      timestamp: new Date().toISOString(),
      ...data,
    })
  },

  warn: (message: string, data?: Record<string, unknown>) => {
    console.warn(`[WARN] ${message}`, {
      timestamp: new Date().toISOString(),
      ...data,
    })
  },

  error: (message: string, error?: Error, data?: Record<string, unknown>) => {
    console.error(`[ERROR] ${message}`, {
      timestamp: new Date().toISOString(),
      error: error?.message,
      stack: error?.stack,
      ...data,
    })
  },
}

/**
 * Simple operation logging
 * Logs operation success or failure with minimal parameters
 */
const logOperation = (params: {
  message: string
  error?: Error
  data?: Record<string, unknown>
}): void => {
  if (params.error) {
    log.error(`${params.message}`, params.error, params.data)
  } else {
    log.info(`${params.message}`, params.data)
  }
}

export const loggingUtils = {
  logOperation,
}
