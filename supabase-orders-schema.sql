-- ============================================
-- PowerCore Orders Schema - 订单系统
-- 在 Supabase SQL Editor 中执行此文件
-- ============================================

-- 1. 创建 orders 表
CREATE TABLE IF NOT EXISTS orders (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    items JSONB NOT NULL DEFAULT '[]',
    subtotal NUMERIC(12, 2) NOT NULL DEFAULT 0,
    shipping_cost NUMERIC(12, 2) DEFAULT 0,
    tax NUMERIC(12, 2) DEFAULT 0,
    total NUMERIC(12, 2) NOT NULL DEFAULT 0,
    currency VARCHAR(10) DEFAULT 'USD',
    shipping_address JSONB NOT NULL DEFAULT '{}',
    payment_method VARCHAR(50) NOT NULL DEFAULT 'wire_transfer',
    payment_status VARCHAR(30) NOT NULL DEFAULT 'pending',
    order_status VARCHAR(30) NOT NULL DEFAULT 'pending',
    notes TEXT,
    customer_email VARCHAR(255) NOT NULL,
    tracking_number VARCHAR(100),
    shipped_at TIMESTAMPTZ,
    delivered_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. 启用行级安全 (RLS)
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- 3. RLS 策略
-- 3.1 允许任何人（含游客）创建订单
DROP POLICY IF EXISTS "Anyone can create orders" ON orders;
CREATE POLICY "Anyone can create orders"
    ON orders FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- 3.2 已登录用户只能查看自己的订单
DROP POLICY IF EXISTS "Users can view own orders" ON orders;
CREATE POLICY "Users can view own orders"
    ON orders FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

-- 3.3 游客可通过邮箱查看订单（通过 RPC 函数实现，不直接开放 SELECT 给 anon）
-- 为安全起见，游客不直接拥有 SELECT 权限，需通过服务端查询

-- 3.4 禁止通过 API 更新和删除订单（订单状态变更由服务端管理）
-- 不创建 UPDATE / DELETE 策略，确保前端无法篡改订单

-- 4. 自动更新 updated_at 触发器
DROP TRIGGER IF EXISTS orders_updated_at ON orders;
CREATE TRIGGER orders_updated_at
    BEFORE UPDATE ON orders
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at();

-- 5. 创建索引以提升查询性能
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders(customer_email);
CREATE INDEX IF NOT EXISTS idx_orders_order_status ON orders(order_status);
CREATE INDEX IF NOT EXISTS idx_orders_payment_status ON orders(payment_status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);

-- 6. 更新 profiles 表 - 添加订单关联字段（可选，用于用户中心显示订单统计）
-- 此步骤可选，user_center 可以直接通过 user_id 查询 orders 表

-- ============================================
-- 订单状态说明：
-- order_status: pending → confirmed → processing → shipped → delivered → cancelled
-- payment_status: pending → paid → failed → refunded
-- ============================================

-- 执行完成！
