import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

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

    jwt.verify(token, process.env.JWT_SECRET!);
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
