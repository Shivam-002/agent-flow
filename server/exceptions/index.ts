type APIExceptionOptions<T = Record<string, any>> = {
  errorCode?: string;
  details?: T;
};

export class APIException<T = Record<string, any>> extends Error {
  status: number;
  errorCode?: string;
  details?: T;

  constructor(
    message: string,
    status: number,
    options?: APIExceptionOptions<T>,
  ) {
    super(message);
    this.status = status;
    this.errorCode = options?.errorCode;
    this.details = options?.details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class BadRequestException<
  T = Record<string, any>,
> extends APIException<T> {
  constructor(
    message: string = "Bad Request",
    options?: APIExceptionOptions<T>,
  ) {
    super(message, 400, options);
  }
}

export class NotFoundException<
  T = Record<string, any>,
> extends APIException<T> {
  constructor(
    message: string = "Not Found Exception",
    options?: APIExceptionOptions<T>,
  ) {
    super(message, 404, options);
  }
}

export class AuthenticationException<
  T = Record<string, any>,
> extends APIException<T> {
  constructor(
    message: string = "Authentication failed",
    options?: APIExceptionOptions<T>,
  ) {
    super(message, 400, options);
  }
}

export class InternalServerException<
  T = Record<string, any>,
> extends APIException<T> {
  constructor(
    message: string = "Internal Server Error",
    options?: APIExceptionOptions<T>,
  ) {
    super(message, 500, options);
  }
}
