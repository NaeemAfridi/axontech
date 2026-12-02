import { Link } from "react-router-dom";
import heroIllustration from "../../../assets/Summer-Vibes.png";

const SummarVibes = () => {
  return (
    <section
      data-aos-duration="1000"
      data-aos="fade-in"
      className="bg-transparent w-full mx-auto flex flex-col md:flex-row items-center justify-between my-4 md:my-8 gap-6"
    >
      <div className="w-full md:w-7/12 md:py-5 lg:py-10 text-center md:text-start">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#00A7E1] bg-white/80 px-3 py-1 rounded-full mb-3 shadow-sm">
          FLEXER Digital Engineering &amp; AI Agency
        </span>
        <h1 className="w-full md:w-11/12 text-[#181945] text-4xl sm:text-5xl font-semibold leading-tight my-3">
          Taking Your Ideas to Scalable Production
        </h1>
        <p className="w-full md:w-11/12 text-gray-700 text-base font-normal leading-relaxed my-4">
          FLEXER designs and builds custom web applications, WordPress &amp;
          Shopify storefronts, business management systems, and intelligent AI
          agents tailored to real operational workflows.
        </p>
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-6">
          <Link to="/contact">
            <button
              type="button"
              className="bg-custom-gradient inline-flex items-center border-0 py-2.5 px-6 rounded-lg focus:outline-none text-white text-sm md:text-base font-medium shadow-lg"
            >
              Let&apos;s Talk
            </button>
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center py-2.5 px-6 rounded-lg border border-[#00A7E1] text-[#00A7E1] hover:bg-white text-sm md:text-base font-medium transition-colors"
          >
            Explore Portfolio
          </Link>
        </div>
      </div>

      <div className="w-full md:w-5/12 h-auto my-4 md:my-0">
        <img
          src={heroIllustration}
          alt="FLEXER custom software and AI solutions illustration"
          className="w-full h-[300px] md:h-[380px] object-contain"
        />
      </div>
    </section>
  );
};

export default SummarVibes;
