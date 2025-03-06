import PageHeading from "../components/PageHeading";

function InternshipPage() {
  const PageTitle = {
    heading: "Internship",
    number: "03",
  };

  return (
    <div className="h-screen bg-gray-100 dark:bg-gray-900 transition-all duration-300 p-6">
      <PageHeading PageTitle={PageTitle} />
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl font-bold text-purple-600 dark:text-purple-400">
          Internship
        </h1>
        <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          During my internship, I gained hands-on experience in software
          development, working on real-world projects and improving my skills in
          coding, problem-solving, and teamwork.
        </p>
      </div>
    </div>
  );
}

export default InternshipPage;
