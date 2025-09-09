import SectionTitle from "../components/SectionTitle";

export default function Work() {
  return (
    <section id="work" className="py-20 bg-gray-100">
      <SectionTitle
        title="Our Work"
        subtitle="Explore our portfolio of design projects and case studies."
      />
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-40 bg-white rounded-xl shadow-md hover:scale-105 transition flex items-center justify-center text-gray-500"
          >
            Project {i}
          </div>
        ))}
      </div>
    </section>
  );
}
