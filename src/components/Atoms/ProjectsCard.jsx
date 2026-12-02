import { FiExternalLink, FiLayers } from "react-icons/fi";
import { Link } from "react-router-dom";

const statusStyles = {
  Production: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Prototype: "bg-amber-50 text-amber-700 border-amber-200",
  "Capability Reference": "bg-slate-100 text-slate-700 border-slate-200",
};

const ProjectsCard = ({ project, aos, onViewDetails }) => {
  const { title, img, categoryLabel, status, description, tags = [], url } =
    project;

  return (
    <article
      data-aos-duration={aos?.aosDuration || "1000"}
      data-aos={aos?.aosData || "zoom-out"}
      className="w-full h-full flex flex-col bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100"
    >
      <div className="w-full h-52 relative overflow-hidden bg-slate-900">
        <img
          className="w-full h-full object-cover"
          src={img}
          alt={`${title} — ${categoryLabel}`}
        />
        <span
          className={`absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full border shadow-sm ${
            statusStyles[status] || statusStyles.Production
          }`}
        >
          {status === "Production"
            ? "Live Production"
            : status === "Prototype"
            ? "UI / Prototype"
            : "Capability Reference"}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-grow justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#00A7E1] uppercase tracking-wide">
            {categoryLabel}
          </span>
          <h3 className="font-bold text-lg text-[#181945] mt-1 mb-2">
            {title}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">{description}</p>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium bg-cyan-50 text-[#0369A1] px-2.5 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100 gap-3">
          <button
            type="button"
            onClick={() => onViewDetails?.(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 hover:text-[#00A7E1] transition-colors"
          >
            <FiLayers className="w-4 h-4" />
            <span>Project Overview</span>
          </button>

          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A7E1] hover:text-[#0188b5] transition-colors"
            >
              <span>Live Preview</span>
              <FiExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A7E1] hover:text-[#0188b5] transition-colors"
            >
              <span>Request Solution</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectsCard;
