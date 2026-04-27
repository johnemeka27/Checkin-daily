export default function InsightCard({ title, desc }: any) {
  return (
    <div className="bg-gray-50 p-4 rounded-xl">
      <p className="font-medium">{title}</p>
      <p className="text-sm text-gray-500">{desc}</p>
    </div>
  );
}