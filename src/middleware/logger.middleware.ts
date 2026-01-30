import { Request, Response, NextFunction } from 'express';

export const loggerMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const { method, originalUrl, ip } = req;
    const time = new Date().toISOString();

    console.log(`[${time}] ${method} ${originalUrl} - IP: ${ip}`);

    // 响应完成后打印状态码
    res.on('finish', () => {
        console.log(`[${time}] ${method} ${originalUrl} - Status: ${res.statusCode}`);
    });

    next();
};