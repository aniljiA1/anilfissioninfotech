import SectionTitle from "../components/SectionTitle";

export default function Services() {
  return (
    <section id="services" className="py-20">
      <SectionTitle
        title="Our Services"
        subtitle="We provide digital solutions, branding, and product design to help you succeed."
      />
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {["UI/UX Design", "Web Development", "Brand Strategy"].map((service) => (
          <div
            key={service}
            className="p-6 rounded-xl shadow-md hover:shadow-xl transition"
          >
            <h3 className="text-xl font-semibold mb-2">{service}</h3>
            <p className="text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
