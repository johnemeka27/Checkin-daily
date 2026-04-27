"use server";

import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Helper to create the Supabase client for Server Actions
async function getSupabase() {
  const cookieStore = await cookies(); // In Next.js 15+, cookies() is async
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value, ...options });
          } catch (error) {
            // This can be ignored if the client is called from a Server Component
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value: "", ...options });
          } catch (error) {
            // This can be ignored if the client is called from a Server Component
          }
        },
      },
    }
  );
}

export async function signup(formData: FormData) {
  const supabase = await getSupabase();
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const fullName = formData.get("fullName") as string;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
    },
  });

  if (error) {
    return redirect(`/signup?message=${encodeURIComponent(error.message)}`);
  }
  
  // No error? Proceed to redirect
  redirect("/signup?message=Check your email to verify your account!");
}

export async function login(formData: FormData) {
  const supabase = await getSupabase();
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return redirect(`/login?message=${encodeURIComponent(error.message)}`);
  }

  // Success redirect
  redirect("/");
}

export async function logout() {
  const supabase = await getSupabase();
  await supabase.auth.signOut();
  redirect("/onboarding");
}

// app/auth/actions.ts

export async function deleteUserAccount() {
  const supabase = await getSupabase();
  
  // 1. Get the current user
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  // 2. Delete the user (This requires Service Role or a specific setup)
  // For a basic setup, we sign them out and then delete their profile row
  // In a full production app, you would use a Supabase Edge Function to delete the Auth User.
  const { error } = await supabase.from('profiles').delete().eq('id', user.id);
  
  if (!error) {
    await supabase.auth.signOut();
    return redirect("/onboarding");
  }
}
