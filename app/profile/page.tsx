"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import BottomNav from "@/components/BottomNav";
import { useApp } from "@/context/AppContext";
import { calculateStreak } from "@/utils/streak";

export default function Profile() {
  const { checkins, user } = useApp();
  const streak = calculateStreak(checkins);
  const router = useRouter();

  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    if (user) fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
    if (data) {
      setProfile(data);
      setNotifications(data.settings?.notifications ?? true);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/onboarding");
  };

  const handleDeleteAccount = async () => {
    const confirmed = confirm("Are you absolutely sure? This will permanently delete all your mood history and profile data.");
    if (confirmed) {
      // Delete profile data
      await supabase.from('profiles').delete().eq('id', user.id);
      // Delete checkins
      await supabase.from('checkins').delete().eq('user_id', user.id);
      // Sign out
      await supabase.auth.signOut();
      router.push("/onboarding");
    }
  };

  const toggleNotifications = async () => {
    const newValue = !notifications;
    setNotifications(newValue);
    await supabase.from('profiles').update({
      settings: { ...profile?.settings, notifications: newValue }
    }).eq('id', user.id);
  };

  const SettingRow = ({ icon, label, subtext, color = "text-gray-700", onClick, toggle }: any) => (
    <button 
      type="button"
      onClick={onClick} 
      className="w-full flex items-center justify-between p-4 hover:bg-gray-50/80 active:bg-gray-100 transition-all group outline-none"
    >
      <div className="flex items-center gap-4">
        <span className="text-xl bg-gray-50 w-10 h-10 flex items-center justify-center rounded-xl group-hover:bg-white transition-all shadow-sm">
          {icon}
        </span>
        <div className="text-left">
          <p className={`text-sm font-bold ${color}`}>{label}</p>
          {subtext && <p className="text-[10px] text-gray-400 font-medium uppercase tracking-tight">{subtext}</p>}
        </div>
      </div>
      {toggle !== undefined ? (
        <div className={`w-10 h-5 rounded-full transition-all relative ${toggle ? 'bg-[#6C63FF]' : 'bg-gray-200'}`}>
          <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${toggle ? 'right-1' : 'left-1'}`} />
        </div>
      ) : (
        <span className="text-gray-300 group-hover:text-gray-400 transition-colors text-lg">›</span>
      )}
    </button>
  );

  return (
    <main className="p-5 pb-28 space-y-8 bg-[#F7F8FC] min-h-screen transition-colors duration-300">
      {/* 1. Header */}
      <div className="flex flex-col items-center py-8">
        <div className="w-28 h-28 bg-gradient-to-br from-[#6C63FF] to-[#8E87FF] rounded-[2rem] overflow-hidden flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-indigo-200 border-4 border-white">
          {profile?.avatar_url ? (
            <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
          ) : (
            <span>{profile?.full_name?.charAt(0) || user?.email?.charAt(0) || "?"}</span>
          )}
        </div>
        <h1 className="text-2xl font-black text-gray-900 mt-4">{profile?.full_name || "User"}</h1>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{user?.email}</p>
      </div>

      {/* 2. Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card p-5 bg-white border-b-4 border-orange-400">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Current Streak</p>
          <p className="text-2xl font-black text-gray-800">🔥 {streak}</p>
        </div>
        <div className="card p-5 bg-white border-b-4 border-purple-400">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Logs</p>
          <p className="text-2xl font-black text-gray-800">📊 {checkins.length}</p>
        </div>
      </div>

      {/* 3. Settings */}
      <div className="space-y-7">
        <section>
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1 mb-3">General</h3>
          <div className="card !p-0 overflow-hidden divide-y divide-gray-50 bg-white">
            <SettingRow icon="🔔" label="Push Notifications" toggle={notifications} onClick={toggleNotifications} />
            <SettingRow icon="🛡️" label="Privacy Policy" onClick={() => window.open('https://google.com')} />
            <SettingRow icon="📄" label="Terms of Service" onClick={() => window.open('https://google.com')} />
            <SettingRow icon="💬" label="Contact Support" onClick={() => window.location.href='mailto:support@wellbeing.com'} />
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1 mb-3">Danger Zone</h3>
          <div className="card !p-0 overflow-hidden divide-y divide-gray-50 bg-white border border-red-100">
            <SettingRow icon="👋" label="Sign Out" color="text-red-500" onClick={handleLogout} />
            <SettingRow icon="⚠️" label="Delete Account" color="text-red-400" onClick={handleDeleteAccount} />
          </div>
        </section>
      </div>

      <BottomNav />
    </main>
  );
}
