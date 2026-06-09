# 矿用卡车轮胎智能监测及管理系统

MJD OTR Health Management System

## 技术栈

- Vue 3 + TypeScript
- Ant Design Vue 4
- Vite 6
- Vue Router 4
- Pinia
- Axios
- vite-plugin-mock（Mock 数据）

## 项目结构

```
otr-health/
├── .env.development          # 开发环境配置
├── .env.staging              # 预发布环境配置
├── .env.production           # 生产环境配置
├── index.html                # 入口 HTML
├── package.json
├── tsconfig.json
├── vite.config.ts
├── mock/                     # Mock 数据
│   ├── user.ts               # 用户登录/信息接口
│   └── menu.ts               # 菜单权限接口
└── src/
    ├── main.ts               # 应用入口
    ├── App.vue               # 根组件
    ├── env.d.ts              # 类型声明
    ├── router/
    │   └── index.ts          # 路由配置 + 导航守卫
    ├── store/
    │   └── user.ts           # 用户状态（token/用户信息/菜单）
    ├── utils/
    │   ├── request.ts        # Axios 封装（拦截器/友好报错）
    │   ├── time.ts           # 北京时间工具函数
    │   └── tip.ts            # 功能未开发提示（Ant Design Modal）
    ├── layouts/
    │   └── BasicLayout.vue   # 主布局（侧边栏 + 顶栏 + 内容区）
    └── views/
        ├── login/
        │   └── index.vue     # 登录页
        ├── dashboard/
        │   └── index.vue     # 系统首页（统计卡片 + 报警表格）
        └── placeholder/
            └── index.vue     # 通用占位页（带按钮交互提示）
```

## 环境配置

| 变量 | 说明 |
|------|------|
| `VITE_APP_TITLE` | 系统标题 |
| `VITE_API_BASE_URL` | 接口地址 |
| `VITE_USE_MOCK` | 是否启用 Mock |

## 启动

```bash
pnpm install
pnpm dev        # 开发环境（含 Mock）
pnpm build      # 生产构建
pnpm build:staging  # 预发布构建
```

## 演示账号

| 账号 | 密码 | 角色 | 菜单权限 |
|------|------|------|----------|
| admin | 123456 | 管理员 | 全部6个模块 |
| operator | 123456 | 操作员 | 4个模块（无统计报表、系统管理） |

## 开发规范

- 禁止使用原生弹框（alert / confirm / prompt），统一使用 Ant Design Vue 的 Modal / message
- 表单必须进行验证
- 时间统一使用北京时间（UTC+8），通过 `src/utils/time.ts` 工具函数处理
- 接口报错使用友好提示，通过 `src/utils/request.ts` 拦截器统一处理
- 未开发功能的按钮点击后弹出 Ant Design Modal 提示，通过 `src/utils/tip.ts` 实现
