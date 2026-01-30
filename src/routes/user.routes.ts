import { Router, Request, Response } from 'express';
import { AppError } from '../middleware/error.middleware';
import { User, LoginRequest } from '../types';

const router = Router();

// 模拟数据库
const users: User[] = [
    { id: '1', name: 'Tracy', email: 'tracy@test.com', age: 28 },
    { id: '2', name: 'Alice', email: 'alice@test.com' },
];

/**
 * @route GET /api/users
 * @desc 获取所有用户
 */
router.get('/', (req: Request, res: Response) => {
    res.json({
        code: 200,
        message: '获取用户列表成功',
        data: users,
    });
});

/**
 * @route GET /api/users/:id
 * @desc 通过 ID 获取单个用户
 */
router.get('/:id', (req: Request, res: Response, next) => {
    const { id } = req.params;
    const user = users.find(u => u.id === id);

    if (!user) {
        // 抛出自定义错误，由全局错误中间件处理
        return next(new AppError(`用户 ID ${id} 不存在`, 404));
    }

    res.json({
        code: 200,
        message: '获取用户成功',
        data: user,
    });
});

/**
 * @route POST /api/users/login
 * @desc 用户登录（演示请求体校验）
 */
router.post('/login', (req: Request<{}, {}, LoginRequest>, res: Response, next) => {
    const { username, password } = req.body;

    // 简单校验
    if (!username || !password) {
        return next(new AppError('用户名和密码不能为空', 400));
    }

    // 模拟登录成功
    if (username === 'admin' && password === '123456') {
        return res.json({
            code: 200,
            message: '登录成功',
            data: {
                token: 'JWT-TOKEN-123456',
                user: users[0],
            },
        });
    }

    next(new AppError('用户名或密码错误', 401));
});

export default router;