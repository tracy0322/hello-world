import express, { Express } from 'express';
import cors from 'cors';
import path from 'path';
import { loggerMiddleware } from './middleware/logger.middleware';
import { AppError, errorMiddleware } from './middleware/error.middleware';
import routes from './routes';

const app: Express = express();

// 1. 跨域中间件
app.use(cors());

// 2. 解析 JSON 请求体（必须）
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // 解析表单格式

// 3. 日志中间件
app.use(loggerMiddleware);

// 4. 静态文件服务（托管 public 文件夹）
app.use(express.static(path.join(__dirname, '../public')));

// 5. API 路由前缀
app.use('/api', routes);

// 6. 根路由（访问 localhost:3000 时返回静态页面）
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// 7. 404 处理
app.use((req, res, next) => {
    next(new AppError(`路径 ${req.originalUrl} 不存在`, 404));
});

// 8. 全局错误处理（必须放在最后）
app.use(errorMiddleware);

export default app;