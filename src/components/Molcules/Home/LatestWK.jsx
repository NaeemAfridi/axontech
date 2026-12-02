import { Link } from "react-router-dom";
import { FiExternalLink } from "react-icons/fi";
import { details } from "../../../assets/data/projectsDetails";

const featuredIds = ["daftari", "ceerat", "najeeb-group"];

const LatestWK = () => {
  const featuredProjects = details.filter((p) => featuredIds.includes(p.id));

  return (
    <div className="w-full mt-14 flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl md:text-2xl font-semibold text-[#181945]">
            Our Latest Verified Work
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Selected production applications and corporate web platforms built
            and deployed live.
          </p>
        </div>
        <Link
          to="/projects"
          className="text-sm font-semibold text-[#00A7E1] hover:underline whitespace-nowrap"
        >
          View all projects &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {featuredProjects.map((item) => (
          <div
            key={item.id}
            data-aos-duration="1000"
            data-aos="zoom-in-up"
            className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 flex flex-col justify-between"
          >
            <div>
              <img
                src={item.img}
                alt={`${item.title} preview`}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <span className="text-xs font-semibold text-[#00A7E1] uppercase">
                  {item.categoryLabel}
                </span>
                <h3 className="text-lg font-semibold text-[#181945] mt-1 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A7E1] hover:underline"
              >
                <span>Visit Live Project</span>
                <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatestWK;
