import Arrow from "../../assets/Frame.svg";
import { useNavigate } from "react-router-dom";

const CardBlogs = ({ img, content, title, slug, category, readTime }) => {
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate(slug ? `/blogs/${slug}` : "/blogs");
  };

  return (
    <article
      data-aos-duration="900"
      data-aos="fade-up"
      data-aos-anchor-placement="top-bottom"
      className="border border-gray-100 w-full bg-white p-4 rounded-2xl shadow-md flex flex-col justify-between"
    >
      <div>
        <img
          src={img}
          alt={title}
          className="rounded-xl object-cover w-full h-48"
        />
        <div className="px-1 pt-4">
          {(category || readTime) && (
            <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
              <span className="font-semibold text-[#00A7E1] uppercase">
                {category}
              </span>
              <span>{readTime}</span>
            </div>
          )}
          <h3 className="my-2 text-base font-semibold text-[#181945] leading-snug">
            {title}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">{content}</p>
        </div>
      </div>

      <div className="px-1 pt-4">
        <button
          type="button"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#00A7E1] hover:underline"
          onClick={handleNavigate}
        >
          <span>READ ARTICLE</span>
          <img src={Arrow} alt="" className="w-3 inline-block" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};

export default CardBlogs;
