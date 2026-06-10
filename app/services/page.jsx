import Link from "next/link";

export default function page() {
  const services = [
    {
      title: "Full Stack Web Development",
      description:
        "Building complete web applications using MongoDB, Express.js, React.js, and Node.js.",
    },
    {
      title: "E-Commerce Development",
      description:
        "Creating modern online stores with product management, cart functionality, authentication, and responsive design.",
    },
    {
      title: "Frontend Development",
      description:
        "Developing fast and responsive user interfaces using React.js, Next.js, Tailwind CSS, and JavaScript.",
    },
    {
      title: "Backend Development",
      description:
        "Building secure APIs, authentication systems, and server-side applications using Node.js and Express.js.",
    },
    {
      title: "Database Management",
      description:
        "Designing and managing MongoDB databases for scalable and efficient applications.",
    },
    {
      title: "Website Maintenance",
      description:
        "Providing updates, bug fixes, performance optimization, and ongoing support for web applications.",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            My Services
          </h1>
          <p className="text-lg text-gray-600">
            Professional web development solutions tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
            >
              <h2 className="text-2xl font-semibold text-blue-600 mb-4">
                {service.title}
              </h2>

              <p className="text-gray-600 leading-7">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Skills Section */}
        <section className="mt-20">
          <h2 className="text-4xl font-bold text-center mb-10 text-black">
            Technologies I Use
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React.js",
              "Next.js",
              "Node.js",
              "Express.js",
              "MongoDB",
              "Tailwind CSS",
              "Bootstrap",
              "Git",
              "GitHub",
            ].map((tech) => (
              <span
                key={tech}
                className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20 bg-blue-600 text-white rounded-3xl p-10 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Let's Build Something Amazing
          </h2>

          <p className="text-lg mb-6">
            Have a project idea? Let's work together to bring it to life.
          </p>

          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            <Link href="/contact" className="text-blue-600">
              Contact Me
            </Link>
          </button>
        </section>
      </div>
    </main>
  );
}