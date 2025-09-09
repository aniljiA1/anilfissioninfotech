export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold mb-4">{title}</h2>
      <p className="max-w-xl mx-auto text-gray-600">{subtitle}</p>
    </div>
  );
}
