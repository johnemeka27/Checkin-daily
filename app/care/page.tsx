"use client";
import BottomNav from "@/components/BottomNav";

const therapists = [
  { name: "Dr. Sarah Okoro", specialty: "Anxiety & Stress", rate: "₦15,000/hr", bio: "Specializing in CBT for young professionals." },
  { name: "Samuel Adebayo", specialty: "Career Coaching", rate: "₦10,000/hr", bio: "Helping you find balance in high-pressure environments." }
];

export default function FindTherapist() {
  return (
    <main className="p-5 pb-24 space-y-6 bg-[#F7F8FC] min-h-screen">
      <h1 className="text-2xl font-bold text-gray-900">Find Professional Care</h1>
      
      <div className="space-y-4">
        {therapists.map((t, i) => (
          <div key={i} className="card p-5 border-l-4 border-[#6C63FF] hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
              <h2 className="font-bold text-gray-900">{t.name}</h2>
              <span className="text-[10px] bg-purple-50 text-[#6C63FF] px-2 py-1 rounded-full font-bold">{t.rate}</span>
            </div>
            <p className="text-xs text-[#6C63FF] font-bold mb-2 uppercase tracking-widest">{t.specialty}</p>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">{t.bio}</p>
            <button className="w-full btn-primary text-xs py-3">Book Session</button>
          </div>
        ))}
      </div>
      <BottomNav />
    </main>
  );
}
