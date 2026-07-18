const categories = async () => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  const data = await res.json();
  return data.data.news_category;
};

const HomePage = async () => {
  const categoriesData = await categories();
  console.log(categoriesData);
  return (
    <div className="container mx-auto grid grid-cols-12 gap-4 my-15">
      <div className="col-span-3">
        <h2 className="font-bold text-xl">All categories</h2>
        <ul className="flex flex-col gap-2 mt-4">
          {categoriesData.map((category) => {
            return (
              <li
                key={category.category_id}
                className="bg-slate-100 p-2 rounded-lg font-bold text-center text-base"
              >
                {category.category_name}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="font-bold text-3xl bg-purple-100 col-span-6">
        All News
      </div>
      <div className="font-bold text-3xl bg-yellow-100 col-span-3">
        Social icons
      </div>
    </div>
  );
};

export default HomePage;
