import { createBrowserClient } from '@supabase/ssr'

// Ensure these match your .env.local exactly
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// This creates the constant 'supabase' that your pages are looking for
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)
