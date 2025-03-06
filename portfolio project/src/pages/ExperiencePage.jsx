import PageHeading from "../components/PageHeading";

function ExperiencePage() {
  const PageTitle = {
    heading: "Experience",
    number: "02",
  };

  return (
    <div className="h-screen bg-gray-100 dark:bg-gray-900 transition-all duration-300 p-6">
      <PageHeading PageTitle={PageTitle} />

      <div className="max-w-3xl text-center">
        <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          I have worked on multiple projects in front-end and back-end
          development, collaborating with teams to build scalable applications.
          My experience includes working with modern technologies such as React,
          Node.js, and more.
        </p>
      </div>
    </div>
  );
}

export default ExperiencePage;
