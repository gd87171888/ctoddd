# 部署文档

## 环境要求

### 后端
- Node.js >= 16.0.0
- MySQL >= 5.7
- Redis >= 6.0

### 前端
- Node.js >= 16.0.0
- npm >= 8.0.0

## 后端部署

### 1. 安装依赖

```bash
cd backend
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env` 并修改配置:

```bash
cp .env.example .env
```

配置内容:
```env
# 应用配置
APP_PORT=3000
APP_ENV=production

# 数据库配置
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=school_uniform_mall
DB_SYNCHRONIZE=false

# Redis配置
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# JWT配置
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRES_IN=7d

# 文件上传配置
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880

# OSS配置（可选）
OSS_REGION=oss-cn-hangzhou
OSS_ACCESS_KEY_ID=your_access_key_id
OSS_ACCESS_KEY_SECRET=your_access_key_secret
OSS_BUCKET=your_bucket_name

# 微信支付配置
WECHAT_APP_ID=your_wechat_app_id
WECHAT_APP_SECRET=your_wechat_app_secret
WECHAT_MCH_ID=your_mch_id
WECHAT_API_KEY=your_api_key

# 支付宝配置
ALIPAY_APP_ID=your_alipay_app_id
ALIPAY_PRIVATE_KEY=your_private_key
ALIPAY_PUBLIC_KEY=your_public_key

# 阿里云短信配置
SMS_ACCESS_KEY_ID=your_access_key_id
SMS_ACCESS_KEY_SECRET=your_access_key_secret
SMS_SIGN_NAME=your_sign_name
SMS_TEMPLATE_CODE=your_template_code
```

### 3. 创建数据库

```sql
CREATE DATABASE school_uniform_mall CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 4. 运行数据库迁移

```bash
npm run migration:run
```

### 5. 构建项目

```bash
npm run build
```

### 6. 启动服务

开发环境:
```bash
npm run start:dev
```

生产环境:
```bash
npm run start:prod
```

### 7. 使用PM2管理进程（推荐）

安装PM2:
```bash
npm install -g pm2
```

启动应用:
```bash
pm2 start dist/main.js --name school-uniform-mall-backend
```

设置开机自启:
```bash
pm2 startup
pm2 save
```

## 前端用户端部署

### 1. 安装依赖

```bash
cd frontend-user
npm install
```

### 2. 配置API地址

修改 `utils/request.js` 中的 `BASE_URL`:
```javascript
const BASE_URL = 'https://your-api-domain.com/api';
```

### 3. 构建项目

H5:
```bash
npm run build:h5
```

微信小程序:
```bash
npm run build:mp-weixin
```

APP:
```bash
npm run build:app
```

### 4. 部署

**H5**: 将构建后的文件上传到Web服务器

**微信小程序**: 使用微信开发者工具上传代码

**APP**: 使用HBuilderX打包

## 管理后台部署

### 1. 安装依赖

```bash
cd frontend-admin
npm install
```

### 2. 配置API代理

修改 `vite.config.js`:
```javascript
server: {
  proxy: {
    '/api': {
      target: 'https://your-api-domain.com',
      changeOrigin: true,
    },
  },
}
```

生产环境修改 `src/utils/request.js`:
```javascript
const service = axios.create({
  baseURL: 'https://your-api-domain.com/api',
  timeout: 10000,
});
```

### 3. 构建项目

```bash
npm run build
```

### 4. 部署

将 `dist` 目录下的文件上传到Web服务器（如Nginx）

## Nginx配置示例

### 后端API配置

```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

### 管理后台配置

```nginx
server {
    listen 80;
    server_name admin.yourdomain.com;
    root /var/www/frontend-admin/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### H5用户端配置

```nginx
server {
    listen 80;
    server_name h5.yourdomain.com;
    root /var/www/frontend-user/dist/build/h5;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## Docker部署（可选）

### 后端Dockerfile

```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["node", "dist/main.js"]
```

### Docker Compose

```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    depends_on:
      - mysql
      - redis

  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: password
      MYSQL_DATABASE: school_uniform_mall
    volumes:
      - mysql-data:/var/lib/mysql

  redis:
    image: redis:7-alpine
    volumes:
      - redis-data:/data

volumes:
  mysql-data:
  redis-data:
```

## 监控和日志

### PM2日志查看

```bash
pm2 logs school-uniform-mall-backend
```

### 应用监控

```bash
pm2 monit
```

## 备份策略

### 数据库备份

每日自动备份:
```bash
#!/bin/bash
DATE=$(date +%Y%m%d)
mysqldump -u root -p school_uniform_mall > /backup/db_$DATE.sql
```

### 文件备份

定期备份上传的文件:
```bash
tar -czf /backup/uploads_$DATE.tar.gz /path/to/uploads
```

## 性能优化建议

1. 使用Redis缓存热点数据
2. 启用Nginx gzip压缩
3. 配置CDN加速静态资源
4. 数据库查询优化和索引优化
5. 使用PM2集群模式提高并发能力

```bash
pm2 start dist/main.js -i max --name school-uniform-mall-backend
```

## 安全建议

1. 使用HTTPS加密传输
2. 定期更新依赖包
3. 配置防火墙规则
4. 启用数据库访问白名单
5. 定期备份数据
6. 配置日志监控和告警
