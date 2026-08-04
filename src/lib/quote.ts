import { supabase, isSupabaseConfigured } from './supabase';

export interface QuoteData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  country?: string;
  product_type?: string;
  capacity?: string;
  quantity?: number;
  message?: string;
  source: 'product_quote' | 'whitepaper_download';
  product_id?: string;
  product_model?: string;
}

export interface SubmitResult {
  success: boolean;
  error?: string;
}

/**
 * Submit a quote/lead request to Supabase.
 * Returns a human-readable error message in Chinese on failure.
 */
export async function submitQuote(data: QuoteData): Promise<SubmitResult> {
  if (!isSupabaseConfigured) {
    return {
      success: false,
      error: '数据库尚未配置，请联系站长设置 Supabase 环境变量。',
    };
  }

  try {
    const { error } = await supabase.from('quote_requests').insert([
      {
        name: data.name,
        email: data.email,
        company: data.company || null,
        phone: data.phone || null,
        country: data.country,
        product_type: data.product_type || null,
        capacity: data.capacity || null,
        quantity: data.quantity || null,
        message: data.message || null,
        source: data.source,
        product_id: data.product_id || null,
        product_model: data.product_model || null,
      },
    ]);

    if (error) {
      console.error('[Supabase] insert error:', error);
      return {
        success: false,
        error: '提交失败，请稍后重试或直接发送邮件至 contact@powercore.com',
      };
    }

    return { success: true };
  } catch (err) {
    console.error('[Supabase] network error:', err);
    return {
      success: false,
      error: '网络异常，请检查网络后重试。',
    };
  }
}
