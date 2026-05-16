import jwt from 'jsonwebtoken';
import type { JwtPayload } from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';

export interface AuthenticatedRequest extends Request {
    user?: any;
}

export const isAuth = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const authHeaders = req.headers.authorization;
        if (!authHeaders || !authHeaders.startsWith("Bearer")) {
            res.status(401).json({ message: "Please Login - No auth headers" });
            return;
        }
        const token = authHeaders.split(" ")[1];
        if (!token) {
            res.status(401).json({ message: "Please Login - No token" });
            return;
        }
        const decodedValue = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;
        if (!decodedValue) {
            res.status(401).json({ message: "Please Login - Invalid token" });
            return;
        }
        req.user = decodedValue;
        next();
    } catch (err) {
        res.status(401).json({ message: "Please Login - Invalid token" });
    }
}
