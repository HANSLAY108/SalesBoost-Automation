import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase URL and Anon Key are missing from .env.local. Authentication will not work until you add them.");
}

export const supabase = createClient(supabaseUrl || 'http://placeholder.com', supabaseAnonKey || 'placeholder');
