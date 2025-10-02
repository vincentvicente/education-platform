# 教育科技平台项目

这是一个教育科技平台项目，包含前端和后端两部分。

## 项目结构

- `/client` - 前端项目（React + TypeScript + Vite）
- `/server` - 后端项目（Spring Boot）

## 前端技术栈

- React
- TypeScript
- Vite
- shadcn/ui
- Tailwind CSS
- React Router
- Axios

## 后端技术栈

- Spring Boot
- Spring Security
- Spring Data JPA
- PostgreSQL
- JWT认证

## 如何运行

### 前端

```bash
# 进入前端目录
cd client

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端服务器将在 http://localhost:8080 运行。

### 后端

```bash
# 进入后端目录
cd server

# 使用Maven构建项目
./mvnw clean install

# 运行Spring Boot应用
./mvnw spring-boot:run
```

后端API将在 http://localhost:8081 运行。

## 数据库设计

### 实体关系图

```
┌─────────────────┐         ┌─────────────────┐
│      Users      │         │     Children    │
├─────────────────┤         ├─────────────────┤
│ id (PK)         │◄────────┤ id (PK)         │
│ name            │         │ user_id (FK)    │
│ email           │         │ name            │
│ phone_number    │         │ age             │
│ password        │         │ gender          │
│ wechat_id       │         │ residence       │
│ is_wechat_only  │         │ education_bg    │
│ created_at      │         │ education_goal  │
│ updated_at      │         │ created_at      │
└─────────────────┘         │ updated_at      │
         │                  └─────────────────┘
         │                          ▲
         │                          │
         └────────── One-to-Many ───┘
         (One user can have multiple children)
```

## API端点

### 认证API

- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/test` - 测试认证API

### 孩子信息API

- `GET /api/children` - 获取当前用户的所有孩子信息
- `GET /api/children/{id}` - 获取特定孩子信息
- `POST /api/children` - 创建新的孩子信息
- `PUT /api/children/{id}` - 更新孩子信息
- `DELETE /api/children/{id}` - 删除孩子信息


