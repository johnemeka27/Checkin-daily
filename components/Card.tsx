export default function Card({ children }: any) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
      {children}
    </div>
  );
}