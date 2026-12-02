import { Link } from "react-router-dom";
import { FiCheckCircle, FiExternalLink } from "react-icons/fi";
import { engagementHighlights } from "../assets/data/Testimonial";
import { details as projectDetails } from "../assets/data/projectsDetails";

const Testimonials = () => {
  const verifiedLiveProjects = projectDetails.filter(
    (p) => p.isVerifiedClientWork && p.url
  );

  return (
    <div className="pb-12 mx-5 sm:mx-8 my-10 lg:px-16 space-y-12">
      <div className="mx-auto text-center flex flex-col items-center max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#00A7E1]">
          Client Trust &amp; Delivery Standards
        </span>
        <h1 className="font-semibold my-2 text-2xl md:text-3xl text-[#181945]">
          Transparency First — No Fabricated Reviews
        </h1>
        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
          FLEXER only publishes client testimonials that have been directly
          verified and approved by our partners. Until verified client quotes
          are added, you can review our core delivery commitments and inspect
          our live production work below.
        </p>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {engagementHighlights.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-2"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-[#00A7E1]">
              <FiCheckCircle className="w-4 h-4 text-emerald-500" />
              <span>{item.category}</span>
            </div>
            <h2 className="text-lg font-semibold text-[#181945]">
              {item.title}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {item.content}
            </p>
          </div>
        ))}
      </section>

      <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl font-semibold text-[#181945]">
              Inspect Our Verified Live Work
            </h2>
            <p className="text-sm text-gray-600">
              Direct links to our production websites, platforms, and UI
              prototypes.
            </p>
          </div>
          <Link
            to="/projects"
            className="text-sm font-semibold text-[#00A7E1] hover:underline"
          >
            Open Full Portfolio &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {verifiedLiveProjects.map((project) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl border border-gray-200 hover:border-[#00A7E1] hover:bg-cyan-50/30 transition-colors flex items-start justify-between gap-3"
            >
              <div>
                <h3 className="text-sm font-semibold text-[#181945]">
                  {project.title}
                </h3>
                <span className="text-xs text-[#00A7E1] font-medium">
                  {project.categoryLabel} ({project.status})
                </span>
              </div>
              <FiExternalLink className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
