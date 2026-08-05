-- ============================================
-- 创建 create_order RPC 函数 - 仅登录用户可下单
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
    current_user_id UUID;
BEGIN
    -- 检查是否已登录
    current_user_id := auth.uid();
    IF current_user_id IS NULL THEN
        RETURN jsonb_build_object('success', false, 'error', 'Authentication required');
    END IF;

    -- 生成订单号
    new_order_number := COALESCE(
        order_data->>'order_number',
        'PC-' || UPPER(substr(encode(gen_random_bytes(8), 'hex'), 1, 8))
    );

    -- 插入订单（强制使用当前登录用户 ID）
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
        current_user_id,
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

-- 2. 仅授予 authenticated 角色执行权限（不含 anon）
REVOKE EXECUTE ON FUNCTION create_order(JSONB) FROM anon;
GRANT EXECUTE ON FUNCTION create_order(JSONB) TO authenticated;

-- 3. 清理 orders 表的 INSERT 权限 - 移除 anon 的 INSERT 权限
REVOKE INSERT ON orders FROM anon;
GRANT INSERT ON orders TO authenticated;
GRANT SELECT ON orders TO authenticated;

-- 4. 通知 PostgREST 重新加载 schema
NOTIFY pgrst, 'reload schema';

-- 5. 验证
SELECT proname, prosecurity 
FROM pg_proc 
WHERE proname = 'create_order';

-- 执行完成！
