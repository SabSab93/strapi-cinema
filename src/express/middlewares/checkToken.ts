import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

interface DecodedToken {
  id: number;
  email: string;
  iat: number;
  exp: number;
}

export const checkToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const fullToken = req.headers.authorization;

    if (!fullToken) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const [typeToken, token] = fullToken.split(' ');

    if (typeToken !== 'Bearer' || !token) {
      return res.status(401).json({ message: 'Invalid token type' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as DecodedToken;
    req.token = token;
    req.user = decoded;

    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
