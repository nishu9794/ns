'use client'
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          {/* Left Content */}
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Hi, I'm Shivam Srivastava
            </h1>

            <h2 className="text-2xl font-semibold text-blue-600 mb-4">
              MERN Stack Web Developer
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
             I am an aspiring Software Engineer and Full-Stack MERN Developer with expertise in building scalable, responsive web applications using MongoDB, Express.js, React.js, and Node.js. I have recently completed my Master of Computer Applications (MCA) and enjoy developing secure, high-performance web solutions with RESTful APIs, JWT authentication, and modern UI technologies. I also leverage AI-assisted development tools like ChatGPT and GitHub Copilot to accelerate development, optimize code quality, and enhance productivity.
            </p>

            <div className="flex gap-4">
              <button  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                <Link href="/contact" className="text-white">
                  Contact Me
                </Link>
              </button>

              <button  className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-green-400  transition" >
                             <Link
  href="https://quickart-nine.vercel.app/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAcGRvZgJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAafUUAlNqJd_wZWxl_L7M7CSLcVirm-jhiD1gkQB_G1Q84O65WKwoBzq2-tTxA_aem_fvYdW-0F7Qfhz9FOQCSTgg"
  target="_blank"
  className="ml-2 text-sm font-medium text-blue-600 hover:text-2xl"
>
  projects
</Link>
              </button>
 
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <Image
              src="/a.jpg" // Place your image in public folder
              alt="Shivam"
              width={350}
              height={350}
              className="rounded-full border-4 border-blue-600 shadow-xl object-cover hover:scale-105 transition-transform duration-300 cursor-pointer hover: botder-rounded-50%"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold  text-black text-center mb-8">
            About Me
          </h2>

          <p className="text-lg text-gray-600 text-center leading-relaxed">
            I am a dedicated web developer with strong knowledge of
            JavaScript, React.js, Node.js, Express.js, MongoDB, and
            Next.js. I enjoy creating fast, scalable, and user-friendly
            web applications. My goal is to continuously learn new
            technologies and build impactful digital products.
          </p>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl text-black font-bold text-center mb-10">
            Education
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-2xl font-semibold mb-2  text-black">
                Bachelor of Computer Applications (BCA)
              </h3>
              <p className="text-gray-600">
                Completed graduation in Computer Applications with a
                strong foundation in programming and web development.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-2xl font-semibold mb-2  text-black">
                Master of Computer Applications (MCA)
              </h3>
              <p className="text-gray-600">
                Recently completed MCA to enhance my technical and
                software development skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-10  text-black">
            Skills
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
              "Git",
              "Ai tools chatgpt",
              "GitHub",

            ].map((skill) => (
              <span
                key={skill}
                className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
<section className="py-16 bg-gray-50">

         {/* CTA Section */}
                <div className="mt-20 text-center bg-blue-600 text-white p-10 rounded-3xl">
                    <h2 className="text-3xl font-bold mb-4">
                        Gallery
                    </h2>
                    <p className="mb-6 text-lg">
                        some memory.
                    </p>
                    <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                        <Link href="/photo" className="text-blue-600">
                            View Gallery
                        </Link>
                    </button>
                </div>
</section>
      {/* Projects Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl  text-black font-bold text-center mb-10">
            My Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold  text-black mb-2">
                Airbnd clone
              </h3>
              <p className="text-gray-600">
                Built using Node.js, Express, MongoDB, EJS, Passport.js,
                and Bootstrap.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2  text-black">
                Quickard
              </h3>
              <p className="text-gray-600">
                JWT-based Login & Signup system with secure
                authentication.e-commarce website 
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold  text-black mb-2">
                Grocey Store
              </h3>
              <p className="text-gray-600">
                 where you can buy fresh vegitable 
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}