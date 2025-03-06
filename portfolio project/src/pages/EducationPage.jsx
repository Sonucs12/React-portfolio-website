import PageHeading from "../components/PageHeading";

function EducationPage() {
  const PageTitle = {
    heading: "Education",
    number: "04",
  };

  return (
    <div className="h-screen bg-gray-100 dark:bg-gray-900 transition-all duration-300 p-6">
      <PageHeading PageTitle={PageTitle} />

      <div className="max-w-3xl text-center">
        <h1 className="text-4xl font-bold text-purple-600 dark:text-purple-400">
          Education
        </h1>
        <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          I have a strong academic background in computer science, where I
          developed a deep understanding of algorithms, data structures, and
          software engineering principles.
        </p>
      </div>
    </div>
  );
}

export default EducationPage;
