import Marquee from "react-fast-marquee";

const news = [
  {
    id: 1,
    title: "Government Announces New Digital Services Initiative",
  },
  {
    id: 2,
    title: "Tech Startup Raises $10 Million in Funding Round",
  },
  {
    id: 3,
    title: "Major Highway Expansion Project Approved",
  },
  {
    id: 4,
    title: "University Launches AI Research Center",
  },
  {
    id: 5,
    title: "National Cricket Team Wins Series Finale",
  },
];

const BreakingNews = () => {
  return (
    <div className="flex justify-between items-center gap-4 bg-gray-200 p-3 rounded-xl container mx-auto">
      <button className="btn bg-red-500 hover:bg-red-600 text-white">
        Latest News
      </button>
      <Marquee pauseOnHover={true} speed={100}>
        {news.map((n) => (
          <span className="mx-5" key={n.id}>
            {n.title}
          </span>
        ))}
      </Marquee>
    </div>
  );
};

export default BreakingNews;
