// ============================================================
// PowerCore 独立站 - 新询盘邮件通知 Edge Function
// 当 quote_requests 表有新记录插入时，自动发邮件通知站长
//
// 部署步骤：
// 1. npm install -g supabase
// 2. supabase login
// 3. supabase link --project-ref your-project-ref
// 4. supabase functions deploy send-quote-notification --no-verify-jwt
// 5. 在 Supabase Dashboard 设置 Edge Function Secrets:
//    RESEND_API_KEY=re_xxxxx
//    NOTIFY_EMAIL=your@email.com   (收件邮箱)
// 6. 在 Supabase Dashboard > Database > Webhooks 添加:
//    表名: quote_requests
//    事件: INSERT
//    URL: https://your-project-ref.supabase.co/functions/v1/send-quote-notification
// ============================================================

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") ?? "";
const NOTIFY_EMAIL = Deno.env.get("NOTIFY_EMAIL") ?? "contact@powercore.com";
const RESEND_FROM = Deno.env.get("RESEND_FROM") ?? "PowerCore Leads <onboarding@resend.dev>";

interface WebhookPayload {
  type: string;
  table: string;
  record: Record<string, unknown>;
  schema: string;
  old_record: Record<string, unknown> | null;
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const payload: WebhookPayload = await req.json();

    // 只处理 INSERT 事件
    if (payload.type !== "INSERT" || payload.table !== "quote_requests") {
      return new Response(JSON.stringify({ message: "ignored" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const r = payload.record;
    const sourceLabel = r.source === "whitepaper_download" ? "白皮书下载" : "产品询盘";
    const subject =
      r.source === "whitepaper_download"
        ? `[Lead] 新白皮书下载 - ${r.name}`
        : `[Lead] 新产品询盘 - ${r.name} (${r.product_model ?? "N/A"})`;

    // 构建邮件 HTML 内容
    const rows = [
      ["来源", sourceLabel],
      ["姓名", r.name as string],
      ["邮箱", r.email as string],
      ["公司", (r.company as string) || "—"],
      ["电话", (r.phone as string) || "—"],
      ["国家", r.country as string],
      ["产品型号", (r.product_model as string) || "—"],
      ["产品类型", (r.product_type as string) || "—"],
      ["容量", (r.capacity as string) || "—"],
      ["数量", r.quantity ? String(r.quantity) : "—"],
      ["留言", (r.message as string) || "—"],
      ["提交时间", new Date(r.created_at as string).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" })],
    ];

    const tableHtml = rows
      .map(
        ([label, value]) =>
          `<tr><td style="padding:8px 16px;color:#64748b;font-size:13px;border-bottom:1px solid #f1f5f9;width:120px;">${label}</td><td style="padding:8px 16px;color:#1e293b;font-size:14px;border-bottom:1px solid #f1f5f9;">${value}</td></tr>`
      )
      .join("");

    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;">
        <div style="background:linear-gradient(135deg,#0ea5e9,#10b981);padding:24px;border-radius:12px 12px 0 0;">
          <h1 style="color:#fff;margin:0;font-size:20px;">PowerCore 新询盘通知</h1>
          <p style="color:rgba(255,255,255,0.8);margin:4px 0 0;font-size:13px;">${sourceLabel} · ${new Date().toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" })}</p>
        </div>
        <div style="border:1px solid #e2e8f0;border-top:none;border-radius:0 0 12px 12px;overflow:hidden;">
          <table style="width:100%;border-collapse:collapse;">
            ${tableHtml}
          </table>
        </div>
        <div style="margin-top:16px;text-align:center;">
          <a href="https://supabase.com/dashboard/project/_/editor" style="display:inline-block;background:#0ea5e9;color:#fff;text-decoration:none;padding:10px 24px;border-radius:8px;font-size:14px;font-weight:600;">前往 Supabase 管理后台</a>
        </div>
        <p style="color:#94a3b8;font-size:12px;text-align:center;margin-top:16px;">此邮件由 PowerCore 独立站系统自动发送，请勿回复。</p>
      </div>
    `;

    // 调用 Resend API 发送邮件
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: RESEND_FROM,
        to: [NOTIFY_EMAIL],
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("[Resend] send failed:", res.status, errText);
      return new Response(JSON.stringify({ error: "email_send_failed", detail: errText }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    console.log("[notify] email sent for quote:", r.id);
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("[notify] unexpected error:", err);
    return new Response(JSON.stringify({ error: "internal_error", detail: String(err) }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
