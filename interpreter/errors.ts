import { Token } from './token';

export class RuntimeError extends Error {
  constructor(public readonly token: Token, message: string) {
    super(message);
    Object.setPrototypeOf(this, RuntimeError.prototype);
  }
}
