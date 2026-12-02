import educationImg from "../../../assets/Projects/VIRTUAL-EDUCATION.png";

const Aims = () => {
  return (
    <div className="w-full rounded-xl p-8 md:p-10 bg-white shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
      <div
        data-aos-duration="1000"
        data-aos="fade-right"
        className="w-full md:w-7/12 text-center md:text-start"
      >
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#00A7E1] bg-cyan-50 px-3 py-1 rounded-full mb-3">
          Verified Portfolio &amp; Capabilities
        </span>
        <h1 className="w-full md:w-11/12 text-2xl md:text-3xl font-bold text-[#181945] leading-snug">
          <span className="text-[#01a7e1]">FLEX</span>
          <span className="text-emerald-500">ER</span> builds production web
          platforms, e-commerce systems, and AI automation
        </h1>
        <p className="w-full md:w-10/12 text-sm md:text-base text-gray-600 my-4 leading-relaxed">
          Explore our verified client web applications, engineering and
          infrastructure websites, interactive UI prototypes, and technical
          capabilities across WordPress, Shopify, and intelligent AI agents.
        </p>
      </div>
      <div className="w-full md:w-4/12">
        <img
          data-aos-duration="1000"
          data-aos="fade-left"
          src={educationImg}
          alt="FLEXER digital engineering and portfolio illustration"
          className="w-full h-auto mx-auto md:mr-0 object-cover rounded-lg"
        />
      </div>
    </div>
  );
};

export default Aims;
