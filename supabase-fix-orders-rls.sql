-- ============================================
-- 修复 orders 表 RLS 策略
-- 在 Supabase SQL Editor 中执行此文件
-- ============================================

-- 1. 删除所有现有策略
DROP POLICY IF EXISTS "Anyone can create orders" ON orders;
DROP POLICY IF EXISTS "Users can view own orders" ON orders;

-- 2. 重新创建 INSERT 策略 - 使用 public 角色确保所有用户都能下单
CREATE POLICY "Anyone can create orders"
    ON orders FOR INSERT
    TO public
    WITH CHECK (true);

-- 3. 重新创建 SELECT 策略 - 登录用户只能查看自己的订单
CREATE POLICY "Users can view own orders"
    ON orders FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

-- 4. 验证策略已创建
SELECT tablename, policyname, cmd, roles, qual, with_check 
FROM pg_policies 
WHERE tablename = 'orders';

-- 执行完成！
