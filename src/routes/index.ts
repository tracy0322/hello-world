import { Router } from 'express';
import userRoutes from './user.routes';

const router = Router();

// 挂载用户路由
router.use('/users', userRoutes);

export default router;