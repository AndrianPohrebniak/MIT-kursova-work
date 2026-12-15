// An error with an HTTP status. Services throw it, the error handler turns it into JSON.
export class AppError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
