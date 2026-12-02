import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaNodeJs,
  FaReact,
  FaShopify,
  FaWordpress,
} from "react-icons/fa";
import {
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
} from "react-icons/si";
import { FiCpu } from "react-icons/fi";

const techStack = [
  { name: "React", Icon: FaReact, color: "text-sky-500" },
  { name: "Next.js", Icon: SiNextdotjs, color: "text-gray-900" },
  { name: "Node.js", Icon: FaNodeJs, color: "text-emerald-600" },
  { name: "NestJS", Icon: SiNestjs, color: "text-rose-600" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "text-blue-700" },
  { name: "MongoDB", Icon: SiMongodb, color: "text-green-600" },
  { name: "WordPress", Icon: FaWordpress, color: "text-sky-700" },
  { name: "Shopify", Icon: FaShopify, color: "text-emerald-500" },
  { name: "AI Agents", Icon: FiCpu, color: "text-[#00A7E1]" },
];

const FeaturedIn = () => {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <section className="bg-transparent w-full mx-auto flex flex-col mt-12 gap-5">
      <div className="w-full mx-auto flex flex-wrap items-center gap-3">
        <span className="border-r-2 text-[#181945] border-[#2221218c] pr-4 text-base sm:text-lg font-semibold">
          Core Technologies
        </span>
        <span className="text-[#00A7E1] text-sm sm:text-base font-medium">
          Modern web, e-commerce, database &amp; AI automation stack
        </span>
      </div>

      <div className="w-full flex justify-center md:justify-start flex-wrap gap-3 sm:gap-4">
        {techStack.map(({ name, Icon, color }) => (
          <div
            key={name}
            data-aos="flip-left"
            data-aos-duration="700"
            className="px-4 py-3 rounded-xl flex items-center justify-center gap-2.5 bg-white shadow-sm border border-gray-100 hover:border-[#00A7E1] hover:shadow-md transition-all"
          >
            <Icon className={`w-5 h-5 ${color}`} aria-hidden="true" />
            <span className="text-sm font-medium text-[#181945]">{name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedIn;
