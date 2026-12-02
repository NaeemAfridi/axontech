import { Link } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import { engagementHighlights } from "../../../assets/data/Testimonial";

const Testimonial = () => {
  return (
    <section
      data-aos="fade-up"
      data-aos-duration="900"
      className="w-full my-14"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#00A7E1]">
            Client Commitments
          </span>
          <h2 className="text-xl md:text-2xl font-semibold text-[#181945] mt-1">
            How FLEXER Delivers Every Engagement
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Verified client quotes are published only with direct authorization;
            meanwhile, explore our live production deployments and delivery
            standards.
          </p>
        </div>
        <Link
          to="/testimonials"
          className="text-sm font-semibold text-[#00A7E1] hover:underline whitespace-nowrap"
        >
          View delivery standards &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {engagementHighlights.slice(0, 3).map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2 text-[#00A7E1] text-xs font-semibold uppercase mb-2">
                <FiCheckCircle className="w-4 h-4 text-emerald-500" />
                <span>{item.category}</span>
              </div>
              <h3 className="text-base font-semibold text-[#181945] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
