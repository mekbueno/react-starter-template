import { isAxiosError } from 'axios';
import { ZodError } from 'zod';

/** Normalised error shape for every failed API request. */
export class ApiError extends Error {
  readonly status: number | undefined;
  readonly data: unknown;

  constructor(message: string, options: { status?: number; data?: unknown; cause?: unknown } = {}) {
    super(message, { cause: options.cause });
    this.name = 'ApiError';
    this.status = options.status;
    this.data = options.data;
  }

  static fromAxiosError(error: unknown): ApiError {
    if (!isAxiosError(error)) {
      return new ApiError(error instanceof Error ? error.message : 'Unknown error', {
        cause: error,
      });
    }

    const data: unknown = error.response?.data;
    const serverMessage =
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof data.message === 'string'
        ? data.message
        : undefined;

    return new ApiError(serverMessage ?? error.message, {
      status: error.response?.status,
      data,
      cause: error,
    });
  }
}

/** Turn any thrown value into a user-facing message. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof ZodError) return 'Received an unexpected response from the server.';
  if (error instanceof Error) return error.message;
  return 'Something went wrong.';
}
