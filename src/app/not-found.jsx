import Link from "next/link";

const NotFoundPage = () => {
  return (
    <div className="h-[95vh] flex flex-col items-center justify-center gap-4 bg-gray-200">
      <h2 className="text-4xl text-purple-600">
        This page is not found, please try again.
      </h2>
      <Link href="/">
        <button className="btn bg-purple-600 hover:bg-purple-500 text-white">
          Back to Home
        </button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
