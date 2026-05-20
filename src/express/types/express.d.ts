import 'express-serve-static-core';

export interface DecodedToken {
  id: number;
  email: string;
  iat: number;
  exp: number;
}

declare module 'express-serve-static-core' {
  interface Request {
    token?: string;
    user?: DecodedToken;
  }
}
