import { Link } from "react-router-dom";
import heroImg from "../assets/Summer-Vibes.png";
import laptopImg from "../assets/laptop.png";
import analyticsImg from "../assets/analytics.png";
import mobileImg from "../assets/mobile.png";
import CheckIcon from "../assets/icons/CheckIcon";
import { Button, TeamCard } from "../components/Atoms";
import { currentTeam, previousTeam } from "../assets/data/teamData";

const missionPoints = [
  "Full-stack web engineering with modern frameworks and databases",
  "Practical AI agents and workflow automation tailored to real operations",
  "Multi-channel e-commerce execution across Shopify, Amazon, eBay, and TikTok Shop",
  "Transparent communication, clean code, and post-launch reliability",
];

const AboutUs = () => {
  return (
    <div className="pb-12 mx-5 sm:mx-8 my-10 lg:px-16 space-y-16">
      {/* Section 1: About FLEXER */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div
          data-aos="fade-right"
          data-aos-duration="1000"
          className="flex flex-col w-full md:w-6/12 text-center md:text-start"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-[#00A7E1] mb-2">
            About Our Agency
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-[#181945] leading-tight mb-4">
            <span className="text-[#01a7e1]">FLEX</span>
            <span className="text-emerald-500">ER</span> — Software, E-commerce
            &amp; AI Solutions
          </h1>
          <p className="text-gray-600 text-base leading-relaxed">
            FLEXER is a digital engineering and automation agency focused on
            building dependable web platforms, business management systems,
            WordPress and Shopify storefronts, and intelligent AI workflows. We
            partner with startups, enterprises, and growing brands to turn
            operational bottlenecks into clean, scalable software.
          </p>
        </div>

        <div
          data-aos="fade-left"
          data-aos-duration="1000"
          className="w-full md:w-6/12 grid grid-cols-2 gap-4"
        >
          <img
            src={laptopImg}
            alt="FLEXER full-stack web engineering workspace"
            className="w-full h-48 sm:h-60 object-cover rounded-2xl shadow-md"
          />
          <img
            src={analyticsImg}
            alt="FLEXER business software and analytics systems"
            className="w-full h-48 sm:h-60 object-cover rounded-2xl shadow-md md:mt-6"
          />
        </div>
      </section>

      {/* Section 2: Client Priority */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-10">
        <div
          data-aos="fade-right"
          data-aos-duration="1000"
          className="w-full md:w-5/12 relative flex justify-center"
        >
          <div className="bg-[#DBEFFA] rounded-3xl p-6 w-full max-w-md">
            <img
              src={heroImg}
              alt="Collaborative software planning at FLEXER"
              className="w-full h-64 object-contain"
            />
          </div>
        </div>

        <div
          data-aos="fade-left"
          data-aos-duration="1000"
          className="w-full md:w-6/12 flex flex-col text-center md:text-start gap-4"
        >
          <span className="text-[#00A7E1] text-xs font-semibold uppercase tracking-wider">
            Our Priority
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#181945] leading-snug">
            Built Around Clarity, Speed &amp; Real Outcomes
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Every engagement starts with understanding your business workflow—not
            pushing generic templates. Whether launching a corporate platform,
            digitizing school or enterprise records, scaling an online store, or
            deploying AI customer support agents, our priority is shipping
            maintainable solutions that work in production.
          </p>
          <div className="flex justify-center md:justify-start">
            <Link to="/contact">
              <Button
                title="Start a Project"
                className="bg-custom-gradient font-medium py-2.5 px-6 rounded-lg focus:outline-none text-white text-sm shadow-md"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Team */}
      <section className="flex flex-col">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[#00A7E1] text-xs font-semibold uppercase tracking-wider">
            People Behind FLEXER
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#181945] mt-1">
            Leadership &amp; Engineering Team
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Our multidisciplinary team combines business operations, full-stack
            software development, graphic design, and marketplace commerce.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentTeam.map((member) => (
            <TeamCard key={member.id} {...member} />
          ))}
        </div>

        {/* Previous Experience / Alumni Section */}
        <div className="mt-10 pt-8 border-t border-gray-200">
          <div className="mb-5 text-center md:text-start">
            <h3 className="text-lg font-semibold text-[#181945]">
              Previous Team Experience &amp; Contributors
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Recognizing specialists who previously contributed to FLEXER
              projects during their tenure with the agency.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {previousTeam.map((member) => (
              <TeamCard key={member.id} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Mission & Vision */}
      <section
        data-aos="fade-up"
        data-aos-duration="900"
        className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="w-full md:w-7/12 flex flex-col gap-4 text-center md:text-start">
            <span className="text-[#00A7E1] text-xs font-semibold uppercase tracking-wider">
              Mission &amp; Vision
            </span>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#181945]">
              Practical Technology That Scales With Your Business
            </h2>
            <p className="text-gray-600 text-base leading-relaxed">
              Our mission is to bridge modern software engineering, e-commerce
              growth, and practical AI automation for organizations across the
              globe—delivering systems that teams actually enjoy using.
            </p>
            <ul className="space-y-2.5 text-sm md:text-base text-[#181945] text-start">
              {missionPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckIcon className="w-[18px] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full md:w-4/12">
            <div className="bg-[#FADBE2] rounded-3xl p-5">
              <img
                src={mobileImg}
                alt="Mobile and web engineering deliverables"
                className="w-full h-56 object-cover rounded-2xl shadow"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
