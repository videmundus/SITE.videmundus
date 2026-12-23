export class AuthFlowError extends Error {
  constructor(
    message: string,
    readonly isEmailNotConfirmed = false,
    readonly statusCode?: number,
  ) {
    super(message);
    this.name = 'AuthFlowError';
    Object.setPrototypeOf(this, AuthFlowError.prototype);
  }
}