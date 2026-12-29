export class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;
  readonly data: Record<string, unknown> | undefined;

  constructor(
    statusCode: number,
    code: string,
    message: string,
    data?: Record<string, unknown>,
  ) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
    this.data = data;
  }
}
