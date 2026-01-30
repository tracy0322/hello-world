import app from './app';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`✅ 服务器已启动（环境：${process.env.NODE_ENV || 'development'}）`);
    console.log(`🔗 访问地址：http://localhost:${PORT}`);
    console.log(`📚 API 文档：http://localhost:${PORT}/api/users`);
});