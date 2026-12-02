import { useMemo, useState } from "react";
import { FiExternalLink, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import { Aims } from "../components/Molcules";
import { ProjectsCard } from "../components/Atoms";
import { details, portfolioCategories } from "../assets/data/projectsDetails";

const Projects = () => {
  const [category, setCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const aos = { aosDuration: "800", aosData: "fade-up" };

  const filteredProjects = useMemo(() => {
    if (category === "all") return details;
    return details.filter((item) => item.filterCategories.includes(category));
  }, [category]);

  return (
    <div className="pb-12 mx-5 sm:mx-8 my-10 lg:px-16 flex flex-col gap-6">
      <Aims />

      <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <h2 className="font-semibold text-2xl md:text-3xl text-[#181945]">
            Our Projects &amp; Capabilities
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Verified production web platforms, UI prototypes, and capability
            blueprints across our core service domains.
          </p>
        </div>
        <span className="text-xs font-medium text-gray-500">
          Showing {filteredProjects.length}{" "}
          {filteredProjects.length === 1 ? "item" : "items"}
        </span>
      </div>

      {/* Category Filter Tabs */}
      <div>
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center gap-2.5 md:gap-3"
        >
          {portfolioCategories.map((item) => {
            const isActive = category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setCategory(item.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? "bg-custom-gradient text-white shadow-md"
                    : "bg-white text-gray-700 hover:text-[#00A7E1] border border-gray-200"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <hr className="w-full border-gray-200 my-6" />
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectsCard
            key={project.id}
            project={project}
            aos={aos}
            onViewDetails={setSelectedProject}
          />
        ))}
      </div>

      {/* Project Overview Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[80] bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 bg-slate-900">
              <img
                src={selectedProject.img}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-800 p-1.5 rounded-full shadow"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold text-[#00A7E1] uppercase tracking-wide">
                  {selectedProject.categoryLabel}
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700">
                  {selectedProject.status}
                </span>
              </div>
              <h3
                id="project-modal-title"
                className="text-xl font-bold text-[#181945] mb-2"
              >
                {selectedProject.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                {selectedProject.description}
              </p>

              {!selectedProject.isVerifiedClientWork && (
                <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3 mb-4">
                  This entry is a FLEXER capability reference blueprint
                  demonstrating our technical approach in this category, not a
                  third-party client deployment.
                </p>
              )}

              <div className="flex flex-wrap gap-1.5 mb-5">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium bg-cyan-50 text-[#0369A1] px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
                >
                  Close
                </button>
                {selectedProject.url ? (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-custom-gradient inline-flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium"
                  >
                    <span>Visit Live Site</span>
                    <FiExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    onClick={() => setSelectedProject(null)}
                    className="bg-custom-gradient inline-flex items-center px-4 py-2 rounded-lg text-white text-sm font-medium"
                  >
                    Discuss This Capability
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
