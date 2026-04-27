"use client";

import { Home, Calendar, BarChart, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNav() {
  const path = usePathname();

  const item = (href: string, Icon: any, label: string) => {
    const active = path === href;

    return (
      <Link href={href} className="flex flex-col items-center text-xs">
        <Icon
          size={20}
          className={active ? "text-[#6C63FF]" : "text-gray-400"}
        />
        <span className={active ? "text-[#6C63FF]" : "text-gray-400"}>
          {label}
        </span>
      </Link>
    );
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t py-2 flex justify-around">
      {item("/", Home, "Today")}
      {item("/history", Calendar, "History")}
      {item("/insights", BarChart, "Insights")}
      {item("/profile", User, "Profile")}
    </div>
  );
}