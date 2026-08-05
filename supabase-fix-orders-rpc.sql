-- ============================================
-- 创建 create_order RPC 函数 - 绕过 RLS 安全插入订单
-- 在 Supabase SQL Editor 中执行此文件
-- ============================================

-- 1. 创建插入订单的函数（SECURITY DEFINER 绕过 RLS）
CREATE OR REPLACE FUNCTION create_order(order_data JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    new_order_id UUID;
    new_order_number VARCHAR(50);
    result JSONB;
BEGIN
    -- 生成订单号
    new_order_number := COALESCE(
        order_data->>'order_number',
        'PC-' || UPPER(substr(encode(gen_random_bytes(8), 'hex'), 1, 8))
    );

    -- 插入订单
    INSERT INTO orders (
        user_id,
        order_number,
        items,
        subtotal,
        shipping_cost,
        tax,
        total,
        currency,
        shipping_address,
        payment_method,
        payment_status,
        order_status,
        notes,
        customer_email
    ) VALUES (
        order_data->>'user_id'::UUID,
        new_order_number,
        order_data->'items',
        COALESCE((order_data->>'subtotal')::NUMERIC, 0),
        COALESCE((order_data->>'shipping_cost')::NUMERIC, 0),
        COALESCE((order_data->>'tax')::NUMERIC, 0),
        COALESCE((order_data->>'total')::NUMERIC, 0),
        COALESCE(order_data->>'currency', 'USD'),
        order_data->'shipping_address',
        COALESCE(order_data->>'payment_method', 'wire_transfer'),
        'pending',
        'pending',
        order_data->>'notes',
        order_data->>'customer_email'
    )
    RETURNING id, order_number INTO new_order_id, new_order_number;

    result := jsonb_build_object(
        'success', true,
        'id', new_order_id,
        'order_number', new_order_number
    );

    RETURN result;
EXCEPTION WHEN OTHERS THEN
    result := jsonb_build_object(
        'success', false,
        'error', SQLERRM
    );
    RETURN result;
END;
$$;

-- 2. 授予所有角色执行权限
GRANT EXECUTE ON FUNCTION create_order(JSONB) TO anon;
GRANT EXECUTE ON FUNCTION create_order(JSONB) TO authenticated;

-- 3. 同时确保 orders 表的 GRANT 正确
GRANT INSERT ON orders TO anon;
GRANT INSERT ON orders TO authenticated;
GRANT SELECT ON orders TO authenticated;

-- 4. 通知 PostgREST 重新加载 schema
NOTIFY pgrst, 'reload schema';

-- 5. 验证函数已创建
SELECT proname, prosecurity, proacl 
FROM pg_proc 
WHERE proname = 'create_order';

-- 执行完成！
