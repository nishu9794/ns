import Image from "next/image";
export default function page() {
  return (
    <main className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h1>
          <p className="text-lg text-gray-600">
            Web Developer | MERN Stack Developer | MCA Student
          </p>
        </div>

        {/* About Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-3xl font-semibold mb-6 text-center text-blue-600">
            Who Am I?
          </h2>
<div>  <div className="flex justify-center">
            <Image
              src="/l.jpg" // Place your image in public folder
              alt="Shivam"
              width={350}
              height={350}
              className="rounded-50% border-4 border-blue-600 shadow-xl object-cover hover:rounded-full  transition-transform duration-500 cursor-pointer "
            />
          </div>
          
          
           </div>
          <p className="text-gray-700 leading-8 text-lg mb-6 mt-5">
            Hello! I'm <span className="font-semibold">Shivam Srivastava</span>,
            a passionate MERN Stack Developer currently pursuing my
            Master of Computer Applications (MCA). I completed my
            Bachelor of Computer Applications (BCA) and have a strong
            interest in modern web technologies and software development.
          </p>

          <p className="text-gray-700 leading-8 text-lg mb-6">
            I specialize in building responsive and user-friendly web
            applications using React.js, Next.js, Node.js, Express.js,
            MongoDB, and Tailwind CSS. I enjoy transforming ideas into
            real-world digital solutions.
          </p>

          <p className="text-gray-700 leading-8 text-lg">
            One of my notable projects is an eCommerce website where I
            implemented product listings, shopping cart functionality,
            authentication, and a responsive user interface. Through my
            projects, I continuously improve my skills and stay updated
            with the latest industry trends.
          </p>
        </div>

        {/* Education & Experience */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-semibold mb-4 text-blue-600">
              Education
            </h3>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-black text-lg">
                  Master of Computer Applications (MCA)
                </h4>
                <p className="text-gray-600">
                  Currently Pursuing
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-black text-lg">
                  Bachelor of Computer Applications (BCA)
                </h4>
                <p className="text-gray-600">
                  Completed
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-semibold mb-4 text-blue-600">
              What I Do
            </h3>

            <ul className="space-y-3 text-gray-700">
              <li>✓ MERN Stack Development</li>
              <li>✓ E-Commerce Website Development</li>
              <li>✓ Responsive UI Design</li>
              <li>✓ REST API Development</li>
              <li>✓ Authentication & Authorization</li>
              <li>✓ Next.js Applications</li>
            </ul>
          </div>
        </div>

        {/* Mission */}
        <div className="bg-blue-600 text-white rounded-2xl p-10 mt-12 text-center">
          <h2 className="text-3xl font-bold mb-4">
            My Goal
          </h2>

          <p className="text-lg max-w-3xl mx-auto">
            My goal is to become a highly skilled Full Stack Developer,
            build impactful web applications, and contribute to
            innovative projects that solve real-world problems.
          </p>
        </div>
      </div>
    </main>
  );
}