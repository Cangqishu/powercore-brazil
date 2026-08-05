-- ============================================
-- 修复 create_order 函数 - 移除 pgcrypto 依赖
-- 在 Supabase SQL Editor 中执行此文件
-- ============================================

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
    current_user_id := auth.uid();
    IF current_user_id IS NULL THEN
        RETURN jsonb_build_object('success', false, 'error', 'Authentication required');
    END IF;

    -- 使用 order_data 中的订单号，或用 md5 生成
    new_order_number := COALESCE(
        order_data->>'order_number',
        'PC-' || UPPER(substr(md5(random()::text || clock_timestamp()::text), 1, 8))
    );

    INSERT INTO orders (
        user_id, order_number, items, subtotal, shipping_cost, tax, total,
        currency, shipping_address, payment_method, payment_status,
        order_status, notes, customer_email
    ) VALUES (
        current_user_id, new_order_number, order_data->'items',
        COALESCE((order_data->>'subtotal')::NUMERIC, 0),
        COALESCE((order_data->>'shipping_cost')::NUMERIC, 0),
        COALESCE((order_data->>'tax')::NUMERIC, 0),
        COALESCE((order_data->>'total')::NUMERIC, 0),
        COALESCE(order_data->>'currency', 'USD'),
        order_data->'shipping_address',
        COALESCE(order_data->>'payment_method', 'wire_transfer'),
        'pending', 'pending', order_data->>'notes',
        order_data->>'customer_email'
    )
    RETURNING id, order_number INTO new_order_id, new_order_number;

    RETURN jsonb_build_object('success', true, 'id', new_order_id, 'order_number', new_order_number);
EXCEPTION WHEN OTHERS THEN
    RETURN jsonb_build_object('success', false, 'error', SQLERRM);
END;
$$;

REVOKE EXECUTE ON FUNCTION create_order(JSONB) FROM anon;
GRANT EXECUTE ON FUNCTION create_order(JSONB) TO authenticated;
NOTIFY pgrst, 'reload schema';

-- 验证
SELECT proname FROM pg_proc WHERE proname = 'create_order';
