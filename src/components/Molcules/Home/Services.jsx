import { ServiceCard } from "../../Atoms";
import { servicesList } from "../../../assets/data/servicesData";

const Services = () => {
  return (
    <section className="bg-transparent w-full mx-auto my-14">
      <div
        data-aos="fade-up"
        data-aos-duration="1000"
        className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
      >
        <div className="max-w-2xl text-center md:text-start">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#00A7E1]">
            Our Services
          </span>
          <h2 className="text-[#181945] text-2xl md:text-3xl font-semibold mt-1">
            Software Engineering, E-commerce &amp; AI Solutions
          </h2>
        </div>
        <p className="text-sm text-gray-600 max-w-xl text-center md:text-start">
          From custom full-stack web applications and WordPress/Shopify stores
          to AI agents and business process automation, FLEXER delivers reliable
          digital systems built around real operational goals.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {servicesList.map((service) => (
          <div
            key={service.id}
            data-aos="fade-up"
            data-aos-duration="800"
            className="h-full"
          >
            <ServiceCard
              title={service.title}
              description={service.description}
              iconKey={service.iconKey}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
