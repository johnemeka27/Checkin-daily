"use client";

import { useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Onboarding() {
  const router = useRouter();

  // Auto-skip onboarding if user is already logged in
  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data?.user) {
        router.push("/");
      }
    };
    checkUser();
  }, [router]);

  return (
    <main className="p-8 flex flex-col justify-between h-screen bg-white">
      <div className="mt-10">
        {/* Visual Header */}
        <div className="h-64 bg-[#F3F0FF] rounded-3xl mb-10 flex items-center justify-center relative overflow-hidden">
           <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-pink-100 rounded-full blur-3xl opacity-50" />
           <span className="text-7xl">🧘‍♀️</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-8">
          Your daily moment <br /> 
          <span className="text-[#6C63FF]">of self-reflection</span>
        </h1>

        <ul className="space-y-6">
          <li className="flex items-start gap-4">
            <span className="text-lg">❤️</span>
            <div>
               <p className="text-sm font-semibold text-gray-800">Understand your emotions</p>
               <p className="text-xs text-gray-500">Track how you feel over time</p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-lg">🔒</span>
            <div>
               <p className="text-sm font-semibold text-gray-800">Private and secure</p>
               <p className="text-xs text-gray-500">Only you can see your entries</p>
            </div>
          </li>
        </ul>
      </div>

      <div className="space-y-4">
        {/* Points to Signup to start the flow */}
        <Link
          href="/signup"
          className="block bg-[#6C63FF] text-white py-4 rounded-2xl text-center font-bold shadow-lg shadow-indigo-100 active:scale-[0.98] transition-all"
        >
          Get Started
        </Link>
        
        <p className="text-center text-xs text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="text-[#6C63FF] font-bold">Log in</Link>
        </p>
      </div>
    </main>
  );
}
