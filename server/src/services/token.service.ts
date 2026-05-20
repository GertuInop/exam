import jwt from 'jsonwebtoken';
import 'dotenv/config';

class TokenService {
    verifyToken(token: string) {
        try {
            return jwt.verify(token, process.env.JWT_SECRET!);
        } catch (error) {
            return null;
        }
    }

    authenticateToken = (req: any, res: any, next: any) => {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Токен доступа не предоставлен'
            });
        }

        const decoded = this.verifyToken(token);
        if (!decoded) {
            return res.status(403).json({
                success: false,
                message: 'Недействительный токен'
            });
        }

        (req as any).user = decoded;
        next();
    };
}

export default new TokenService();