import { createClient } from '@supabase/supabase-js';
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://example.supabase.co';
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || 'dummy';
export const supabaseAdmin = createClient(url, key, { auth: { persistSession: false } });