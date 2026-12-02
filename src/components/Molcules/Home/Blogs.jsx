import { Link } from "react-router-dom";
import BlogsCard from "../../Atoms/BlogsCardHome";
import { details } from "../../../assets/data/blogs";

const Blogs = () => {
  const featuredArticles = details.slice(0, 3);

  return (
    <section className="w-full mt-14 flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl md:text-2xl font-semibold text-[#181945]">
            Engineering &amp; AI Insights
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Practical notes from FLEXER on software architecture, e-commerce,
            and AI automation.
          </p>
        </div>
        <Link
          to="/blogs"
          className="text-sm font-semibold text-[#00A7E1] hover:underline whitespace-nowrap"
        >
          View all articles &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {featuredArticles.map((item) => (
          <BlogsCard
            key={item.slug}
            slug={item.slug}
            src={item.img}
            title={item.title}
            content={item.content}
            svg={item.svg}
          />
        ))}
      </div>
    </section>
  );
};

export default Blogs;
