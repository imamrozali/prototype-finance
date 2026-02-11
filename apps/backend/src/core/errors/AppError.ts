export interface IAppError {
  message: string;
  statusCode: number;
  field?: string;
}

export class AppError extends Error implements IAppError {
  public readonly statusCode: number;
  public readonly field?: string;

  constructor(message: string, statusCode = 500, field?: string) {
    super(message);
    this.statusCode = statusCode;
    this.field = field;

    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, field?: string) {
    super(message, 400, field);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string) {
    super(message, 404);
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string) {
    super(message, 403);
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(message, 409);
  }
}
