class ClientError extends Error {
  description: string;

  constructor(message: string, description: string) {
    super(message);
    this.name = "ClientError";
    this.description = description;

    Object.setPrototypeOf(this, ClientError.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ClientError);
    }
  }

  toString(): string {
    return `${this.name}: ${this.message} - ${this.description}`;
  }
}

export default ClientError;
