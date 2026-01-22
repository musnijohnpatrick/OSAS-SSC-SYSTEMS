export default function QuickCard({ title, description, onClick }) {
  return (
    <div
      onClick={onClick}
      className="p-6 bg-white rounded-xl shadow hover:shadow-lg cursor-pointer transition"
    >
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
