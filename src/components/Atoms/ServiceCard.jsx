import {
  FiCode,
  FiCpu,
  FiGlobe,
  FiLayers,
  FiMessageSquare,
  FiRepeat,
  FiServer,
  FiShoppingBag,
  FiSliders,
} from "react-icons/fi";
import { FaWordpress } from "react-icons/fa";

const iconMap = {
  code: FiCode,
  layers: FiLayers,
  wordpress: FaWordpress,
  shopping: FiShoppingBag,
  cpu: FiCpu,
  bot: FiSliders,
  chat: FiMessageSquare,
  globe: FiGlobe,
  workflow: FiRepeat,
  plug: FiServer,
};

const ServiceCard = ({ title, description, iconKey }) => {
  const Icon = iconMap[iconKey] || FiCode;

  return (
    <div className="w-full h-full flex flex-col justify-start items-start gap-3 bg-[#FCF1E1] hover:bg-[#fae8cc] transition-colors rounded-xl p-5 shadow-sm">
      <div className="w-11 h-11 rounded-lg bg-white flex items-center justify-center text-[#00A7E1] shadow-sm">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-[#181945] leading-snug">
        {title}
      </h3>
      {description && (
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export default ServiceCard;
