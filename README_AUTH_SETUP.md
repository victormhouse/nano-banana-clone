# GitHub OAuth 认证设置指南

## 1. 创建 Supabase 项目

1. 访问 [Supabase](https://supabase.com) 并创建新项目
2. 记录项目的 URL 和 anon key

## 2. 配置 GitHub OAuth 应用

1. 访问 [GitHub Developer Settings](https://github.com/settings/applications/new)
2. 创建新的 OAuth 应用：
   - **Application name**: 你的应用名称
   - **Homepage URL**: `http://localhost:3000` (开发环境)
   - **Authorization callback URL**: `http://localhost:3000/auth/callback`

3. 记录 Client ID 和 Client Secret

## 3. 配置 Supabase GitHub 认证

1. 在 Supabase 仪表板中，转到 Authentication > Providers
2. 启用 GitHub 提供商
3. 配置以下设置：
   - **Client ID**: GitHub OAuth 应用的 Client ID
   - **Client Secret**: GitHub OAuth 应用的 Client Secret
   - **Redirect URL**: `http://localhost:3000/auth/callback`

## 4. 环境变量配置

1. 复制 `.env.local.example` 为 `.env.local`
2. 填入以下环境变量：

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 5. 运行应用

```bash
npm run dev
```

## 6. 测试认证流程

1. 访问 `http://localhost:3000`
2. 点击右上角的 "使用 GitHub 登录" 按钮
3. 跳转到 GitHub 授权页面
4. 授权后自动跳转回应用

## 认证流程说明

1. **登录**: 用户点击登录按钮，跳转到 `/api/auth/github`
2. **授权**: GitHub 显示授权页面
3. **回调**: GitHub 重定向到 `/auth/callback` 并携带授权码
4. **交换令牌**: 服务器使用授权码交换访问令牌
5. **创建会话**: Supabase 创建用户会话
6. **状态同步**: 前端组件显示用户信息和登出选项

## 文件结构

```
lib/supabase/
├── server.ts    # 服务器端 Supabase 客户端
└── client.ts    # 客户端 Supabase 客户端

app/
├── api/auth/
│   ├── github/route.ts     # GitHub OAuth 登录端点
│   └── logout/route.ts     # 登出端点
├── auth/
│   ├── callback/route.ts   # OAuth 回调处理
│   └── auth-code-error/page.tsx  # 认证错误页面
└── login/page.tsx          # 登录页面

components/
└── auth-button.tsx         # 认证状态按钮组件
```

## 故障排除

### 认证失败
- 检查 GitHub OAuth 应用的回调 URL 配置
- 确保 Supabase GitHub 提供商的 Client ID 和 Client Secret 正确
- 验证 `.env.local` 中的 Supabase URL 和密钥

### 重定向循环
- 检查 Supabase 项目设置的 Site URL 和 Redirect URLs
- 确保 `http://localhost:3000/auth/callback` 已添加到允许的重定向 URL

### 会话问题
- 检查服务器端和客户端的 Supabase 配置是否一致
- 确保在 Supabase 仪表板中已启用 GitHub 提供商