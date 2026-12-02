import { FiCheckCircle } from "react-icons/fi";

const pillars = [
  "Full-Stack Web",
  "E-commerce Growth",
  "AI Automation",
];

const CustomerCard = ({ className = "" }) => {
  return (
    <div
      data-aos="fade-right"
      data-aos-duration="1000"
      className={`bg-white rounded-xl shadow-md border border-gray-100 p-4 ${className}`}
    >
      <span className="text-xs font-semibold uppercase tracking-wider text-[#00A7E1] block mb-2">
        Delivery Pillars
      </span>
      <ul className="space-y-1.5 text-xs font-medium text-[#181945]">
        {pillars.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <FiCheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CustomerCard;
