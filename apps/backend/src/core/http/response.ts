import type { TypedResponse, ApiResponse } from "@core/types/http";

export class HttpResponder {
  private static send<T>(
    res: TypedResponse<T>,
    status: number,
    payload: ApiResponse<T>,
  ) {
    return res.status(status).json(payload);
  }

  static ok<T>(res: TypedResponse<T>, data: T) {
    return this.send(res, 200, { success: true, data });
  }

  static created<T>(res: TypedResponse<T>, data: T) {
    return this.send(res, 201, { success: true, data });
  }

  static accepted<T>(res: TypedResponse<T>, data: T) {
    return this.send(res, 202, { success: true, data });
  }

  static noContent(res: TypedResponse<null>) {
    return res.status(204).send();
  }

  static fail(
    res: TypedResponse<null>,
    message: string,
    field?: string,
    status = 400,
  ) {
    return this.send(res, status, {
      success: false,
      error: { message, field },
    });
  }

  static forbidden(res: TypedResponse<null>, message = "Forbidden") {
    return this.fail(res, message, undefined, 403);
  }

  static notFound(res: TypedResponse<null>, message = "Resource not found") {
    return this.fail(res, message, undefined, 404);
  }
}

export { HttpResponder as ResponseHandler };
