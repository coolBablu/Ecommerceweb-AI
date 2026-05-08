import { NextResponse } from "next/server";
import { ZodError } from "zod";

export class ApiError extends Error {
  statusCode: number;
  details?: unknown;

  constructor(message: string, statusCode = 400, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.details = details;
  }
}

export function handleApiError(error: unknown, fallbackMessage = "Internal server error.") {
  if (error instanceof ApiError) {
    return NextResponse.json(
      { message: error.message, ...(error.details ? { details: error.details } : {}) },
      { status: error.statusCode },
    );
  }

  if (error instanceof ZodError) {
    return NextResponse.json(
      { message: "Validation failed.", details: error.flatten() },
      { status: 400 },
    );
  }

  console.error(error);
  return NextResponse.json({ message: fallbackMessage }, { status: 500 });
}
