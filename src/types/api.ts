import type { NextResponse } from "next/server";

export type ApiSuccessBody<T = null> = {
  success: true;
  data: T;
};

export type ApiErrorBody = {
  success: false;
  error: {
    message?: string;
    details?: Record<string, string[]>;
  };
};

export type ApiResult<T = null> =
  | (ApiSuccessBody<T> & { status: number })
  | (ApiErrorBody & { status: number });

export type ApiSuccessResponse<T = null> = NextResponse<ApiSuccessBody<T>>;
export type ApiErrorResponse = NextResponse<ApiErrorBody>;
