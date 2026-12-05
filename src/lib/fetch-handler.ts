import type { ApiErrorBody, ApiResult } from "@/types/api";

interface FetchOptions extends RequestInit {
  timeout?: number;
}

type ErrorBody = ApiErrorBody["error"];
type FailureResult = ApiErrorBody & { status: number };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isErrorDetails(value: unknown): value is Record<string, string[]> {
  return (
    isRecord(value) &&
    Object.values(value).every(
      (messages) =>
        Array.isArray(messages) &&
        messages.every((message) => typeof message === "string"),
    )
  );
}

function parseError(value: unknown): ErrorBody | null {
  if (!isRecord(value)) return null;
  if (value.message !== undefined && typeof value.message !== "string") {
    return null;
  }
  if (value.details !== undefined && !isErrorDetails(value.details)) {
    return null;
  }

  const error: ErrorBody = {};
  if (typeof value.message === "string") error.message = value.message;
  if (isErrorDetails(value.details)) error.details = value.details;
  return error;
}

function invalidResponse(status: number): FailureResult {
  return { success: false, error: {}, status };
}

export async function fetchHandler<T>(
  url: string,
  options: FetchOptions = {},
): Promise<ApiResult<T>> {
  const { timeout, headers: customHeaders = {}, ...restOptions } = options;
  const isFormData = restOptions.body instanceof FormData;
  const finalTimeout = timeout ?? (isFormData ? 120_000 : 10_000);

  const headers: HeadersInit = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    Accept: "application/json",
    ...customHeaders,
  };

  let status = 0;

  try {
    const response = await fetch(url, {
      ...restOptions,
      headers,
      signal: AbortSignal.timeout(finalTimeout),
    });
    status = response.status;
    const data: unknown = await response.json();

    if (!isRecord(data) || typeof data.success !== "boolean") {
      return invalidResponse(status);
    }

    if (data.success) {
      if (!Object.hasOwn(data, "data")) {
        return invalidResponse(status);
      }

      // T is a static expectation; only the common envelope is checked here.
      return { success: true, data: data.data as T, status };
    }

    const error = parseError(data.error);
    if (error === null) return invalidResponse(status);
    return { success: false, error, status };
  } catch (err) {
    if (err instanceof DOMException && err.name === "TimeoutError") {
      return { success: false, status: 408, error: {} };
    }
    return invalidResponse(status);
  }
}
