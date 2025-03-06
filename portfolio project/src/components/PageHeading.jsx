import GoBackButton from "../components/GoBackButton";

function PageHeading({ PageTitle }) {
  return (
    <div className="flex gap-32">
      <span className="flex flex-col items-start">
        <GoBackButton />
      </span>

      <div className="relative -top-12 flex flex-row self-start">
        <span className="text-[10rem] text-gray-600 opacity-30 font-bold">
          {PageTitle.number}
        </span>

        <h3 className="relative top-13 right-5 text-2xl md:text-[5rem] text-purple-700 font-extrabold md:first-letter:text-[8rem] first-letter:text-[2.5rem] first-letter:text-purple-700">
          {PageTitle.heading}
        </h3>
      </div>
    </div>
  );
}

export default PageHeading;
