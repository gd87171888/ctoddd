# 数据库设计文档

## 数据库表结构

### 1. 用户表 (users)

| 字段 | 类型 | 说明 | 约束 |
|------|------|------|------|
| id | INT | 用户ID | PRIMARY KEY, AUTO_INCREMENT |
| phone | VARCHAR(11) | 手机号 | UNIQUE, NOT NULL |
| password | VARCHAR(255) | 密码（加密） | |
| nickname | VARCHAR(50) | 昵称 | |
| avatar | VARCHAR(255) | 头像URL | |
| wechat_openid | VARCHAR(100) | 微信OpenID | |
| role | ENUM | 角色 (user, admin, school_admin) | DEFAULT 'user' |
| member_level | ENUM | 会员等级 (normal, silver, gold, platinum) | DEFAULT 'normal' |
| points | INT | 积分 | DEFAULT 0 |
| total_spent | DECIMAL(10,2) | 累计消费 | DEFAULT 0.00 |
| is_active | BOOLEAN | 是否激活 | DEFAULT TRUE |
| created_at | DATETIME | 创建时间 | |
| updated_at | DATETIME | 更新时间 | |

### 2. 学校表 (schools)

| 字段 | 类型 | 说明 | 约束 |
|------|------|------|------|
| id | INT | 学校ID | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(100) | 学校名称 | NOT NULL |
| logo | VARCHAR(255) | 学校Logo | |
| description | TEXT | 学校简介 | |
| address | VARCHAR(255) | 学校地址 | |
| contact_phone | VARCHAR(20) | 联系电话 | |
| sort_order | INT | 排序 | DEFAULT 0 |
| is_active | BOOLEAN | 是否启用 | DEFAULT TRUE |
| created_at | DATETIME | 创建时间 | |
| updated_at | DATETIME | 更新时间 | |

### 3. 分类表 (categories)

| 字段 | 类型 | 说明 | 约束 |
|------|------|------|------|
| id | INT | 分类ID | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(50) | 分类名称 | NOT NULL |
| description | TEXT | 分类描述 | |
| image | VARCHAR(255) | 分类图片 | |
| school_id | INT | 学校ID | FOREIGN KEY |
| sort_order | INT | 排序 | DEFAULT 0 |
| is_active | BOOLEAN | 是否启用 | DEFAULT TRUE |
| created_at | DATETIME | 创建时间 | |
| updated_at | DATETIME | 更新时间 | |

### 4. 商品表 (products)

| 字段 | 类型 | 说明 | 约束 |
|------|------|------|------|
| id | INT | 商品ID | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(100) | 商品名称 | NOT NULL |
| description | TEXT | 商品描述 | |
| images | TEXT | 商品图片（JSON数组） | |
| price | DECIMAL(10,2) | 价格 | NOT NULL |
| original_price | DECIMAL(10,2) | 原价 | |
| category_id | INT | 分类ID | FOREIGN KEY |
| sizes | JSON | 尺码库存 | |
| stock | INT | 总库存 | DEFAULT 0 |
| sales | INT | 销量 | DEFAULT 0 |
| is_active | BOOLEAN | 是否上架 | DEFAULT TRUE |
| is_recommended | BOOLEAN | 是否推荐 | DEFAULT FALSE |
| sort_order | INT | 排序 | DEFAULT 0 |
| created_at | DATETIME | 创建时间 | |
| updated_at | DATETIME | 更新时间 | |

### 5. 购物车表 (cart)

| 字段 | 类型 | 说明 | 约束 |
|------|------|------|------|
| id | INT | 购物车ID | PRIMARY KEY, AUTO_INCREMENT |
| user_id | INT | 用户ID | FOREIGN KEY |
| product_id | INT | 商品ID | FOREIGN KEY |
| quantity | INT | 数量 | NOT NULL |
| size | VARCHAR(20) | 尺码 | |
| is_selected | BOOLEAN | 是否选中 | DEFAULT FALSE |
| created_at | DATETIME | 创建时间 | |
| updated_at | DATETIME | 更新时间 | |

### 6. 地址表 (addresses)

| 字段 | 类型 | 说明 | 约束 |
|------|------|------|------|
| id | INT | 地址ID | PRIMARY KEY, AUTO_INCREMENT |
| user_id | INT | 用户ID | FOREIGN KEY |
| receiver_name | VARCHAR(50) | 收货人姓名 | NOT NULL |
| receiver_phone | VARCHAR(20) | 收货人电话 | NOT NULL |
| province | VARCHAR(50) | 省份 | NOT NULL |
| city | VARCHAR(50) | 城市 | NOT NULL |
| district | VARCHAR(50) | 区/县 | NOT NULL |
| detail_address | VARCHAR(255) | 详细地址 | NOT NULL |
| is_default | BOOLEAN | 是否默认地址 | DEFAULT FALSE |
| created_at | DATETIME | 创建时间 | |
| updated_at | DATETIME | 更新时间 | |

### 7. 订单表 (orders)

| 字段 | 类型 | 说明 | 约束 |
|------|------|------|------|
| id | INT | 订单ID | PRIMARY KEY, AUTO_INCREMENT |
| order_no | VARCHAR(50) | 订单号 | UNIQUE, NOT NULL |
| user_id | INT | 用户ID | FOREIGN KEY |
| total_amount | DECIMAL(10,2) | 订单总额 | NOT NULL |
| discount_amount | DECIMAL(10,2) | 优惠金额 | DEFAULT 0.00 |
| actual_amount | DECIMAL(10,2) | 实付金额 | NOT NULL |
| status | ENUM | 订单状态 | NOT NULL |
| payment_method | ENUM | 支付方式 (wechat, alipay) | |
| payment_time | DATETIME | 支付时间 | |
| receiver_name | VARCHAR(50) | 收货人姓名 | NOT NULL |
| receiver_phone | VARCHAR(20) | 收货人电话 | NOT NULL |
| receiver_address | VARCHAR(255) | 收货地址 | NOT NULL |
| express_company | VARCHAR(50) | 快递公司 | |
| express_no | VARCHAR(50) | 快递单号 | |
| remark | TEXT | 备注 | |
| coupon_id | INT | 优惠券ID | |
| created_at | DATETIME | 创建时间 | |
| updated_at | DATETIME | 更新时间 | |

**订单状态枚举值:**
- `pending_payment`: 待支付
- `pending_shipment`: 待发货
- `shipped`: 已发货
- `completed`: 已完成
- `cancelled`: 已取消
- `refunding`: 退款中
- `refunded`: 已退款

### 8. 订单项表 (order_items)

| 字段 | 类型 | 说明 | 约束 |
|------|------|------|------|
| id | INT | 订单项ID | PRIMARY KEY, AUTO_INCREMENT |
| order_id | INT | 订单ID | FOREIGN KEY |
| product_id | INT | 商品ID | FOREIGN KEY |
| product_name | VARCHAR(100) | 商品名称 | NOT NULL |
| product_image | VARCHAR(255) | 商品图片 | NOT NULL |
| price | DECIMAL(10,2) | 单价 | NOT NULL |
| quantity | INT | 数量 | NOT NULL |
| size | VARCHAR(20) | 尺码 | |
| subtotal | DECIMAL(10,2) | 小计 | NOT NULL |
| created_at | DATETIME | 创建时间 | |
| updated_at | DATETIME | 更新时间 | |

### 9. 优惠券表 (coupons)

| 字段 | 类型 | 说明 | 约束 |
|------|------|------|------|
| id | INT | 优惠券ID | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(100) | 优惠券名称 | NOT NULL |
| description | TEXT | 优惠券描述 | |
| type | ENUM | 优惠券类型 (fixed, percentage) | NOT NULL |
| value | DECIMAL(10,2) | 优惠金额/折扣 | NOT NULL |
| min_amount | DECIMAL(10,2) | 最低消费金额 | NOT NULL |
| total_quantity | INT | 总发放数量 | NOT NULL |
| used_quantity | INT | 已使用数量 | DEFAULT 0 |
| start_time | DATETIME | 开始时间 | NOT NULL |
| end_time | DATETIME | 结束时间 | NOT NULL |
| is_active | BOOLEAN | 是否启用 | DEFAULT TRUE |
| created_at | DATETIME | 创建时间 | |
| updated_at | DATETIME | 更新时间 | |

## 索引设计

```sql
-- 用户表
CREATE INDEX idx_phone ON users(phone);
CREATE INDEX idx_wechat_openid ON users(wechat_openid);

-- 分类表
CREATE INDEX idx_school_id ON categories(school_id);

-- 商品表
CREATE INDEX idx_category_id ON products(category_id);
CREATE INDEX idx_is_recommended ON products(is_recommended);

-- 购物车表
CREATE INDEX idx_user_id ON cart(user_id);
CREATE INDEX idx_product_id ON cart(product_id);

-- 地址表
CREATE INDEX idx_user_id ON addresses(user_id);

-- 订单表
CREATE INDEX idx_order_no ON orders(order_no);
CREATE INDEX idx_user_id ON orders(user_id);
CREATE INDEX idx_status ON orders(status);

-- 订单项表
CREATE INDEX idx_order_id ON order_items(order_id);
CREATE INDEX idx_product_id ON order_items(product_id);
```

## 外键约束

```sql
ALTER TABLE categories ADD FOREIGN KEY (school_id) REFERENCES schools(id);
ALTER TABLE products ADD FOREIGN KEY (category_id) REFERENCES categories(id);
ALTER TABLE cart ADD FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE cart ADD FOREIGN KEY (product_id) REFERENCES products(id);
ALTER TABLE addresses ADD FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE orders ADD FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE order_items ADD FOREIGN KEY (order_id) REFERENCES orders(id);
ALTER TABLE order_items ADD FOREIGN KEY (product_id) REFERENCES products(id);
```
