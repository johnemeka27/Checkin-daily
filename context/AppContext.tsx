"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const AppContext = createContext<any>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [checkins, setCheckins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Handle Auth Session & Changes
    const setData = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      if (session?.user) fetchCheckins(session.user.id);
      setLoading(false);
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchCheckins(session.user.id);
      } else {
        setCheckins([]); // Clear data on logout
      }
    });

    setData();
    return () => subscription.unsubscribe();
  }, []);

  // 2. Fetch checkins from Supabase instead of LocalStorage
  const fetchCheckins = async (userId: string) => {
    const { data, error } = await supabase
      .from("checkins")
      .select("*")
      .eq("user_id", userId)
      .order("date", { ascending: false });

    if (!error && data) setCheckins(data);
  };

  // 3. Save new checkin to Supabase
  const addCheckin = async (checkin: any) => {
    if (!user) return;

    // Save to Database
    const { data, error } = await supabase
      .from("checkins")
      .insert([{ 
        mood: checkin.mood, 
        note: checkin.note, 
        user_id: user.id,
        date: new Date().toISOString() 
      }])
      .select();

    if (!error && data) {
      setCheckins((prev) => [data[0], ...prev]);
    } else {
      console.error("Error saving checkin:", error?.message);
    }
  };

  return (
    <AppContext.Provider value={{ user, checkins, addCheckin, loading }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
