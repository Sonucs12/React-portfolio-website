import { useNavigate } from "react-router-dom";
import AboutSectionCard from "../AboutSectionContainer";
import SeactionHeader from "./SeactionHeader";
import MotionWrapper from "./MotionWrapper";

function AboutMe({ heading }) {
  const navigate = useNavigate();

  const sections = {
    about: { number: "01", title: "About", path: "/about" },
    experience: { number: "02", title: "Experience", path: "/experience" },
    internship: { number: "03", title: "Internship", path: "/internship" },
    education: { number: "04", title: "Education", path: "/education" },
  };

  return (
    <section
      id="about"
      className="px-8 py-4 transition-all duration-500 bg-gray-200 dark:bg-gray-900"
    >
      <SeactionHeader heading={heading} />

      <div className="w-full overflow-x-auto overflow-y-hidden pb-10">
        <div className="flex gap-10 h-screen">
          <div className="flex flex-col min-w-[16rem]">
            {" "}
            <MotionWrapper delay={0}>
              <div
                onClick={() => navigate(sections.about.path)}
                className="cursor-pointer"
              >
                <AboutSectionCard data={sections.about} />
              </div>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                I am a passionate web developer with a strong foundation in
                frontend and backend technologies. My goal is to build
                high-quality, efficient, and user-friendly web applications.
              </p>
            </MotionWrapper>
          </div>

          <div className="flex flex-col justify-end min-w-[18rem]">
            <MotionWrapper delay={0.2}>
              <div
                onClick={() => navigate(sections.experience.path)}
                className="cursor-pointer"
              >
                <AboutSectionCard data={sections.experience} />
              </div>
              <p className="font-bold text-gray-900 dark:text-gray-300">
                Frontend Developer Intern - XYZ Company
              </p>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                Worked as a Frontend Developer Intern at XYZ Company, where I
                developed responsive web applications using React.js, Tailwind
                CSS, and Bootstrap. Contributed to optimizing performance and
                user experience.
              </p>
            </MotionWrapper>
          </div>

          <div className="flex flex-col min-w-[15rem]">
            <MotionWrapper delay={0.3}>
              <div
                onClick={() => navigate(sections.internship.path)}
                className="cursor-pointer"
              >
                <AboutSectionCard data={sections.internship} />
              </div>
              <p className="font-bold text-gray-900 dark:text-gray-300">
                Web Development Intern - ABC Tech
              </p>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                Completed a Web Development Internship at ABC Tech, where I
                worked on dynamic UI components, API integrations, and debugging
                complex frontend issues. Improved website efficiency by 30%
                through performance optimizations.
              </p>
            </MotionWrapper>
          </div>

          <div className="flex flex-col justify-end min-w-[18rem]">
            <MotionWrapper delay={0.4}>
              <div
                onClick={() => navigate(sections.education.path)}
                className="cursor-pointer"
              >
                <AboutSectionCard data={sections.education} />
              </div>
              <p className="font-bold text-gray-900 dark:text-gray-300">
                Diploma in Computer Science and Engineering
              </p>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                I have completed my diploma course in 2024 with{" "}
                <b className="text-gray-900 dark:text-gray-200">9.08</b> CGPA.
              </p>{" "}
            </MotionWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
