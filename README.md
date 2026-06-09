# 矿用卡车轮胎智能监测及管理系统

MJD OTR Health Management System

## How to Run

```bash
docker-compose up --build -d
```

构建完成后访问：http://localhost:8081

停止服务：

```bash
docker-compose down
```

## Services

| 服务 | 说明 | 端口 |
|------|------|------|
| frontend-admin | 管理后台（Vue 3 + Ant Design Vue） | 8081 |

## 测试账号

| 账号 | 密码 | 角色 | 菜单权限 |
|------|------|------|----------|
| admin | 123456 | 管理员 | 全部6个模块 |
| operator | 123456 | 操作员 | 4个模块（无统计报表、系统管理） |

## 题目内容

开发一个矿用卡车轮胎智能监测及管理系统（MJD OTR Health Management System），包含以下功能模块：

- 用户登录（支持管理员和操作员两种角色，基于角色的菜单权限控制）
- 系统首页 Dashboard（在线车辆、轮胎总数、今日报警、轮胎健康率统计卡片 + 最近报警记录表格）
- 实时监测（监测总览、报警管理）
- 轮胎管理（轮胎台账、生命周期）
- 车辆管理（车辆列表、轮胎绑定）
- 统计报表（数据分析、报表导出）
- 系统管理（用户管理、角色管理）

技术要求：Vue 3 + TypeScript + Ant Design Vue 4 + Vite + Vue Router + Pinia + Axios，使用 vite-plugin-mock 提供 Mock 数据，时间统一使用北京时间（UTC+8），禁止使用原生弹框。

---

## 技术栈

- Vue 3 + TypeScript
- Ant Design Vue 4
- Vite 6
- Vue Router 4
- Pinia
- Axios
- vite-plugin-mock（Mock 数据）
- Docker + Nginx（生产部署）

## 项目结构

```
├── docker-compose.yml
├── .gitignore
├── README.md
└── frontend-admin/           # 管理后台
    ├── Dockerfile
    ├── nginx.conf
    ├── .env.development
    ├── .env.staging
    ├── .env.production
    ├── .env.docker
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── mock/
    │   ├── user.ts
    │   └── menu.ts
    └── src/
        ├── main.ts
        ├── App.vue
        ├── env.d.ts
        ├── router/index.ts
        ├── store/user.ts
        ├── utils/
        │   ├── request.ts
        │   ├── time.ts
        │   └── tip.ts
        ├── layouts/BasicLayout.vue
        └── views/
            ├── login/index.vue
            ├── dashboard/index.vue
            └── placeholder/index.vue
```

## 开发规范

- 禁止使用原生弹框（alert / confirm / prompt），统一使用 Ant Design Vue 的 Modal / message
- 表单必须进行验证
- 时间统一使用北京时间（UTC+8），通过 `src/utils/time.ts` 工具函数处理
- 接口报错使用友好提示，通过 `src/utils/request.ts` 拦截器统一处理
- 未开发功能的按钮点击后弹出 Ant Design Modal 提示
