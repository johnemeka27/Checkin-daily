"use client";

import { Suspense } from "react"; // Added for safety
import { signup } from "@/app/auth/actions"; // Fixed path (added @ alias)
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function SignupForm() {
  const searchParams = useSearchParams();
  const message = searchParams.get("message");

  return (
    <form action={signup} className="card max-w-md w-full mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-center">Join Wellbeing AI</h1>
      
      <div>
        <label className="text-xs font-bold text-gray-400 uppercase">Full Name</label>
        <input name="fullName" type="text" required className="w-full p-3 bg-gray-50 rounded-xl" placeholder="Alex Johnson" />
      </div>

      <div>
        <label className="text-xs font-bold text-gray-400 uppercase">Email</label>
        <input name="email" type="email" required className="w-full p-3 bg-gray-50 rounded-xl" placeholder="name@email.com" />
      </div>

      <div>
        <label className="text-xs font-bold text-gray-400 uppercase">Password</label>
        <input name="password" type="password" required className="w-full p-3 bg-gray-50 rounded-xl" placeholder="••••••••" />
      </div>

      <button type="submit" className="w-full bg-[#6C63FF] text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 active:scale-[0.98] transition-all">
        Create Account
      </button>

      {message && <p className="text-center text-sm text-purple-600 font-medium">{message}</p>}
      
      <p className="text-center text-xs text-gray-400">
        Already have an account? <Link href="/login" className="text-[#6C63FF] font-bold">Log in</Link>
      </p>
    </form>
  );
}

export default function SignupPage() {
  return (
    <main className="p-6 flex flex-col justify-center min-h-screen bg-[#F7F8FC]">
      <Suspense fallback={<div>Loading...</div>}>
        <SignupForm />
      </Suspense>
    </main>
  );
}
