// 用户信息接口
export interface User {
    id: string;
    name: string;
    email: string;
    age?: number; // 可选
}

// 登录请求体
export interface LoginRequest {
    username: string;
    password: string;
}