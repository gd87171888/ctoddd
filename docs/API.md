# API 文档

## 基础信息

- 基础路径: `http://localhost:3000/api`
- 认证方式: Bearer Token (JWT)
- 响应格式: JSON

## 认证接口

### 注册
```http
POST /auth/register
Content-Type: application/json

{
  "phone": "13800138000",
  "password": "123456",
  "nickname": "用户昵称"
}
```

### 登录
```http
POST /auth/login
Content-Type: application/json

{
  "phone": "13800138000",
  "password": "123456"
}
```

### 手机验证码登录
```http
POST /auth/login/phone
Content-Type: application/json

{
  "phone": "13800138000",
  "code": "123456"
}
```

## 用户接口

### 获取用户信息
```http
GET /user/profile
Authorization: Bearer {token}
```

### 更新用户信息
```http
PATCH /user/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "nickname": "新昵称",
  "avatar": "头像URL"
}
```

## 学校接口

### 获取学校列表
```http
GET /school
```

### 获取学校详情
```http
GET /school/{id}
```

### 创建学校（管理员）
```http
POST /school
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "学校名称",
  "logo": "Logo URL",
  "address": "学校地址"
}
```

## 分类接口

### 获取分类列表
```http
GET /category?schoolId={schoolId}
```

### 根据学校获取分类
```http
GET /category/school/{schoolId}
```

## 商品接口

### 获取商品列表
```http
GET /product?page=1&limit=10&categoryId={categoryId}&keyword={keyword}&isRecommended={true}
```

### 获取推荐商品
```http
GET /product/recommended?limit=10
```

### 获取商品详情
```http
GET /product/{id}
```

### 创建商品（管理员）
```http
POST /product
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "商品名称",
  "price": 99.00,
  "categoryId": 1,
  "stock": 100,
  "images": ["图片1", "图片2"],
  "sizes": [
    { "size": "120", "stock": 50 },
    { "size": "130", "stock": 50 }
  ]
}
```

## 购物车接口

### 获取购物车列表
```http
GET /cart
Authorization: Bearer {token}
```

### 添加到购物车
```http
POST /cart
Authorization: Bearer {token}
Content-Type: application/json

{
  "productId": 1,
  "quantity": 2,
  "size": "120"
}
```

### 更新商品数量
```http
PATCH /cart/{id}/quantity
Authorization: Bearer {token}
Content-Type: application/json

{
  "quantity": 3
}
```

### 删除购物车项
```http
DELETE /cart/{id}
Authorization: Bearer {token}
```

## 地址接口

### 获取地址列表
```http
GET /address
Authorization: Bearer {token}
```

### 创建地址
```http
POST /address
Authorization: Bearer {token}
Content-Type: application/json

{
  "receiverName": "张三",
  "receiverPhone": "13800138000",
  "province": "广东省",
  "city": "深圳市",
  "district": "南山区",
  "detailAddress": "科技园xxx号",
  "isDefault": true
}
```

### 设置默认地址
```http
PATCH /address/{id}/default
Authorization: Bearer {token}
```

## 订单接口

### 创建订单
```http
POST /order
Authorization: Bearer {token}
Content-Type: application/json

{
  "totalAmount": 299.00,
  "actualAmount": 299.00,
  "receiverName": "张三",
  "receiverPhone": "13800138000",
  "receiverAddress": "广东省深圳市南山区科技园xxx号",
  "items": [
    {
      "productId": 1,
      "productName": "夏季校服",
      "productImage": "图片URL",
      "price": 99.00,
      "quantity": 3,
      "size": "120",
      "subtotal": 297.00
    }
  ]
}
```

### 获取订单列表
```http
GET /order?status={pending_payment|pending_shipment|shipped|completed}
Authorization: Bearer {token}
```

### 获取订单详情
```http
GET /order/{id}
Authorization: Bearer {token}
```

### 取消订单
```http
PATCH /order/{id}/cancel
Authorization: Bearer {token}
```

### 确认收货
```http
PATCH /order/{id}/complete
Authorization: Bearer {token}
```

### 发货（管理员）
```http
PATCH /order/{id}/ship
Authorization: Bearer {token}
Content-Type: application/json

{
  "expressCompany": "顺丰速运",
  "expressNo": "SF1234567890"
}
```

## 优惠券接口

### 获取可用优惠券
```http
GET /coupon/available
```

### 获取优惠券列表（管理员）
```http
GET /coupon?page=1&limit=10
```

### 创建优惠券（管理员）
```http
POST /coupon
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "满100减10",
  "type": "fixed",
  "value": 10,
  "minAmount": 100,
  "totalQuantity": 1000,
  "startTime": "2024-01-01T00:00:00Z",
  "endTime": "2024-12-31T23:59:59Z"
}
```

## 文件上传接口

### 上传单个文件
```http
POST /upload/single
Authorization: Bearer {token}
Content-Type: multipart/form-data

file: [binary]
```

### 上传多个文件
```http
POST /upload/multiple
Authorization: Bearer {token}
Content-Type: multipart/form-data

files: [binary]
```

## 状态码说明

- 200: 成功
- 400: 请求参数错误
- 401: 未登录或token过期
- 403: 无权限
- 404: 资源不存在
- 500: 服务器错误
