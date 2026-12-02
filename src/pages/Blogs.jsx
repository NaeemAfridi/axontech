import { CardBlogs } from "../components/Atoms";
import { details } from "../assets/data/blogs.js";

const Blogs = () => {
  return (
    <div className="pb-12 mx-5 sm:mx-8 my-10 lg:px-16">
      <div className="mx-auto text-center flex flex-col items-center max-w-2xl mb-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#00A7E1]">
          FLEXER Journal
        </span>
        <h1 className="font-semibold my-2 text-2xl md:text-3xl text-[#181945]">
          Insights &amp; Technical Articles
        </h1>
        <p className="text-sm text-gray-600">
          Guides on custom web development, WordPress, Shopify growth, and
          practical AI agents.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {details.map((item) => (
          <CardBlogs
            key={item.slug}
            slug={item.slug}
            img={item.img}
            title={item.title}
            content={item.content}
            category={item.category}
            readTime={item.readTime}
          />
        ))}
      </div>
    </div>
  );
};

export default Blogs;
