# 校服在线商城 (School Uniform Mall)

一个为学生及家长提供便捷校服选购的电商平台，支持按学校分类、尺码选择、在线下单和支付。

## 项目概述

- **项目名称**：校服在线商城
- **目标用户**：学生家长、学校工作人员
- **平台形式**：小程序 / APP / H5 页面 + 后台管理系统

## 技术架构

### 后端
- **框架**：Node.js + NestJS (TypeScript)
- **数据库**：MySQL + Redis
- **ORM**：TypeORM
- **API**：RESTful API
- **认证**：JWT

### 前端用户端
- **框架**：Vue3 + Uni-App
- **支持平台**：微信小程序、H5、APP
- **UI组件**：Uni-UI

### 管理后台
- **框架**：Vue3 + TypeScript
- **UI组件**：Element Plus
- **构建工具**：Vite

### 第三方服务
- 支付：微信支付 / 支付宝
- 短信：阿里云短信服务
- 存储：OSS 对象存储

## 项目结构

```
.
├── backend/              # NestJS 后端
├── frontend-user/        # Uni-App 用户端
├── frontend-admin/       # Vue3 管理后台
├── docs/                 # 项目文档
└── README.md
```

## 功能模块

### 用户端功能
- ✅ 首页（推荐商品、学校专区、搜索）
- ✅ 分类页（学校分类、服装分类）
- ✅ 商品详情（图片、尺码、价格、库存）
- ✅ 购物车管理
- ✅ 订单系统（待付款、待发货、待收货、已完成、售后）
- ✅ 个人中心（订单、优惠券、积分、地址管理）

### 管理后台功能
- ✅ 商品管理（新建、编辑、批量导入导出）
- ✅ 分类管理（学校/班级层级结构）
- ✅ 订单管理（查看、发货、退款、售后）
- ✅ 用户管理（会员等级、积分、消费记录）
- ✅ 营销中心（优惠券、积分规则、活动配置）
- ✅ 系统配置

## 快速开始

### 后端启动

```bash
cd backend
npm install
npm run start:dev
```

### 用户端启动

```bash
cd frontend-user
npm install
npm run dev:h5
```

### 管理后台启动

```bash
cd frontend-admin
npm install
npm run dev
```

## 环境配置

### 数据库配置

1. 创建 MySQL 数据库
2. 配置 Redis
3. 修改 `backend/.env` 文件

### 第三方服务配置

1. 配置微信支付/支付宝支付
2. 配置阿里云短信服务
3. 配置OSS对象存储

详细配置请参考 [部署文档](./docs/DEPLOYMENT.md)

## 文档

- [API 文档](./docs/API.md)
- [数据库设计](./docs/DATABASE.md)
- [部署文档](./docs/DEPLOYMENT.md)

## License

MIT
