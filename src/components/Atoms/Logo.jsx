const Logo = () => {
  return (
    <div className="cursor-pointer inline-flex items-center gap-2.5 py-3 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 40 40"
        fill="none"
        className="w-9 h-9 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="flexerLogoGrad"
            x1="4"
            y1="4"
            x2="36"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#00A7E1" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="10" fill="#181945" />
        <path
          d="M12 11H29V16H17.5V19H26.5V24H17.5V30H12V11Z"
          fill="url(#flexerLogoGrad)"
        />
      </svg>
      <span className="text-xl md:text-2xl font-extrabold tracking-tight text-[#181945]">
        FLEX<span className="text-[#00A7E1]">ER</span>
      </span>
    </div>
  );
};

export default Logo;
