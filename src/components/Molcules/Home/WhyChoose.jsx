import { Link } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import img from "../../../assets/ClueMan.png";
import { CustomerCard } from "../../Atoms";

const capabilities = [
  "Verified production delivery across SaaS, corporate, and marketplace apps",
  "Clean, maintainable architecture with React, Next.js, Node.js, and NestJS",
  "Practical AI workflow automation, support chatbots, and translation agents",
  "Dedicated e-commerce & CMS execution for Shopify, WordPress, Amazon & eBay",
];

const WhyChoose = () => {
  return (
    <section className="min-h-[380px] w-full flex flex-col lg:flex-row items-center justify-between gap-10 mt-20 px-2">
      {/* Visual Side */}
      <div className="w-full lg:w-[52%] min-h-[360px] relative flex items-center justify-center">
        <CustomerCard className="z-20 w-52 absolute top-2 left-0 sm:left-6" />

        <div
          className="w-72 h-72 sm:w-80 sm:h-80 bg-[#FCF1E1] rounded-[24%] relative flex items-end justify-center overflow-visible"
          data-aos="zoom-in"
          data-aos-duration="1200"
        >
          <img
            src={img}
            alt="FLEXER engineering lead illustration"
            className="h-[340px] object-contain"
          />
        </div>

        <div
          data-aos="fade-left"
          data-aos-duration="1000"
          className="z-20 w-60 p-4 text-[#181945] bg-white rounded-xl shadow-md border border-gray-100 absolute bottom-2 right-0 sm:right-6"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-[#00A7E1] block mb-1">
            Engineering Standards
          </span>
          <p className="text-xs text-gray-600 leading-relaxed">
            Milestone-driven execution, responsive UI, and structured handoff
            documentation.
          </p>
        </div>
      </div>

      {/* Content Side */}
      <div
        data-aos="fade-right"
        data-aos-duration="1000"
        className="w-full lg:w-[46%] flex flex-col items-center lg:items-start text-center lg:text-start gap-4"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-[#00A7E1]">
          Why Choose FLEXER
        </span>
        <h2 className="text-[#181945] text-2xl md:text-3xl font-semibold leading-snug">
          Engineering &amp; Automation Built for{" "}
          <span className="text-[#01a7e1]">FLEX</span>
          <span className="text-emerald-500">ER</span> Standards
        </h2>
        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
          We focus on solving real business problems—avoiding bloated templates,
          unclear timelines, or fragile codebases.
        </p>

        <ul className="space-y-2.5 text-sm text-[#181945] text-start w-full">
          {capabilities.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <FiCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <Link to="/contact" className="mt-2">
          <button
            type="button"
            className="bg-custom-gradient inline-flex items-center border-0 py-2.5 px-6 rounded-lg focus:outline-none text-white text-sm font-medium shadow-md"
          >
            Contact Us
          </button>
        </Link>
      </div>
    </section>
  );
};

export default WhyChoose;
