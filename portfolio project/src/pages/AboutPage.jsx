import PageHeading from "../components/PageHeading";
function AboutPage() {
  const PageTitle = {
    heading: "About",
    number: "01",
  };

  return (
    <div className="h-screen bg-gray-100 dark:bg-gray-900 transition-all duration-300 p-6">
      <PageHeading PageTitle={PageTitle} />

      <div className="max-w-3xl text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          About Me
        </h1>
        <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          I am a passionate web developer with experience in creating modern,
          responsive, and interactive web applications. My journey in web
          development has been fueled by curiosity and the drive to continuously
          improve my skills.
        </p>
      </div>
    </div>
  );
}

export default AboutPage;
