"use client";

import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
} from "recharts";

export default function MoodChart({ data }: any) {
  return (
    <ResponsiveContainer width="100%" height={150}>
      <BarChart data={data}>
        <XAxis dataKey="day" />
        <Bar dataKey="value" radius={[6,6,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}