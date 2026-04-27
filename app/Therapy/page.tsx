"use client";

import { therapists } from "@/lib/therapists";
import BottomNav from "@/components/BottomNav";

export default function Therapy() {
  return (
    <main className="p-4 pb-24 space-y-4">

      <h1 className="text-lg font-semibold">
        Talk to a Therapist
      </h1>

      {therapists.map((t) => (
        <div key={t.id} className="card">

          <h2 className="font-semibold">{t.name}</h2>
          <p className="text-sm text-gray-500">{t.specialty}</p>

          <div className="flex justify-between items-center mt-3">
            <span className="text-sm">{t.price}</span>

            <button className="bg-[#6C63FF] text-white px-4 py-2 rounded-xl text-sm">
              Book
            </button>
          </div>

        </div>
      ))}

      <BottomNav />
    </main>
  );
}