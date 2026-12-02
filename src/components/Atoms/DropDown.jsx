import { useState } from "react";

const DropdownMenu = ({ list, title, placeholder, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState("");
  const currentValue = value !== undefined ? value : internalValue;

  const handleSelect = (option) => {
    if (onChange) {
      onChange(option);
    } else {
      setInternalValue(option);
    }
    setIsOpen(false);
  };

  return (
    <div className="w-full lg:mt-4 relative mb-4">
      <label className="block text-sm md:text-base font-medium text-[#181945]">
        {title} :
      </label>
      <div className="flex rounded-md h-12 w-full mt-2 shadow-sm border border-gray-200 bg-white relative">
        <input
          type="text"
          value={currentValue}
          onChange={(event) => {
            if (onChange) {
              onChange(event.target.value);
            } else {
              setInternalValue(event.target.value);
            }
          }}
          placeholder={placeholder}
          className="w-10/12 h-full text-sm px-4 rounded-l-md focus:outline-none bg-transparent"
        />
        <button
          type="button"
          className="w-2/12 bg-white h-full flex justify-center items-center rounded-r-md border-l border-gray-100 focus:outline-none"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label={`Toggle ${title} options`}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <svg
            className={`h-5 w-5 text-gray-500 transition-transform ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {isOpen && (
          <ul
            className="w-full absolute left-0 top-12 z-20 mt-1 rounded-md bg-white border border-gray-200 shadow-lg py-1 max-h-56 overflow-y-auto"
            role="listbox"
          >
            {list.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className="w-full text-left text-gray-700 block px-4 py-2 text-sm hover:bg-cyan-50 hover:text-[#00A7E1]"
                  onClick={() => handleSelect(item)}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default DropdownMenu;
