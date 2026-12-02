import Arrow from "../../assets/Frame.svg";
import { useNavigate } from "react-router-dom";

const BlogsCard = ({ src, title, content, svg, slug }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(slug ? `/blogs/${slug}` : "/blogs");
  };

  return (
    <article
      data-aos="flip-left"
      data-aos-easing="ease-out-cubic"
      data-aos-duration="1200"
      className="w-full bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 flex flex-col justify-between"
    >
      <div className="p-5">
        {svg && <img src={svg} alt="" className="w-6 h-6 mb-2" aria-hidden="true" />}
        <h3 className="my-2 text-base font-semibold text-[#181945] leading-snug">
          {title}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">{content}</p>
        <button
          type="button"
          className="inline-flex items-center gap-2 mt-4 text-xs font-bold text-[#00A7E1] hover:underline"
          onClick={handleClick}
        >
          <span>READ ARTICLE</span>
          <img src={Arrow} alt="" className="w-3 inline-block" aria-hidden="true" />
        </button>
      </div>
      <img
        src={src}
        alt={title}
        className="w-full h-44 object-cover"
      />
    </article>
  );
};

export default BlogsCard;
