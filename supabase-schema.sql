-- ============================================================
-- PowerCore 独立站 - Supabase 建表脚本
-- 在 Supabase Dashboard > SQL Editor 中执行此脚本
-- ============================================================

-- 询盘表：存储所有客户提交的询盘和白皮书下载请求
CREATE TABLE IF NOT EXISTS quote_requests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    phone VARCHAR(50),
    country VARCHAR(100) NOT NULL,
    product_type VARCHAR(100),
    capacity VARCHAR(50),
    quantity INT,
    message TEXT,
    source VARCHAR(50) NOT NULL DEFAULT 'product_quote',
    product_id VARCHAR(100),
    product_model VARCHAR(100),
    status VARCHAR(20) NOT NULL DEFAULT 'new',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 索引：按邮箱、状态、来源查询
CREATE INDEX IF NOT EXISTS idx_quote_requests_email ON quote_requests(email);
CREATE INDEX IF NOT EXISTS idx_quote_requests_status ON quote_requests(status);
CREATE INDEX IF NOT EXISTS idx_quote_requests_source ON quote_requests(source);
CREATE INDEX IF NOT EXISTS idx_quote_requests_created_at ON quote_requests(created_at DESC);

-- ============================================================
-- 行级安全策略 (RLS)
-- ============================================================

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

-- 匿名用户只能 INSERT（提交询盘），不能 SELECT/UPDATE/DELETE
CREATE POLICY "anon_can_insert_quotes"
    ON quote_requests
    FOR INSERT
    TO anon
    WITH CHECK (true);

-- 认证用户（管理后台）可以查看和管理所有询盘
CREATE POLICY "authenticated_can_read_all_quotes"
    ON quote_requests
    FOR SELECT
    TO authenticated
    USING (true);

CREATE POLICY "authenticated_can_update_quotes"
    ON quote_requests
    FOR UPDATE
    TO authenticated
    USING (true);

CREATE POLICY "authenticated_can_delete_quotes"
    ON quote_requests
    FOR DELETE
    TO authenticated
    USING (true);

-- ============================================================
-- 邮件通知：新询盘自动发邮件给站长
-- 在 Supabase Dashboard > Database > Webhooks 中配置
-- 或使用下面的 Database Function + Trigger
-- ============================================================

-- 创建通知函数（需要在 Supabase Edge Function 中发送邮件，
-- 这里先建好函数骨架，邮件发送逻辑在 Edge Function 中实现）
CREATE OR REPLACE FUNCTION notify_new_quote()
RETURNS TRIGGER AS $$
BEGIN
    -- 这里可以通过 pg_notify 发送事件通知
    -- 实际邮件发送由 Supabase Edge Function 处理
    PERFORM pg_notify('new_quote', json_build_object(
        'id', NEW.id,
        'name', NEW.name,
        'email', NEW.email,
        'source', NEW.source,
        'product_model', NEW.product_model,
        'created_at', NEW.created_at
    )::text);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_new_quote_notify
    AFTER INSERT ON quote_requests
    FOR EACH ROW
    EXECUTE FUNCTION notify_new_quote();
