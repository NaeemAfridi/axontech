import { useState } from "react";
import img from "../assets/job.png";
import { Button, DropdownMenu, FileUpload } from "../components/Atoms";
import CheckIcon from "../assets/icons/CheckIcon";
import { Form } from "../components/Molcules";

const dropDownlist = [
  {
    title: "Experience",
    placeholder: "Select Experience",
    list: ["0–6 Months", "6–12 Months", "1–3 Years", "3–6 Years"],
  },
  {
    title: "Position Applied For",
    placeholder: "Select Role",
    list: [
      "Full-Stack Web Development (React / Node / NestJS)",
      "WordPress Development",
      "Shopify & E-commerce Specialist",
      "AI Agents & Workflow Automation",
      "Graphic & UI/UX Design",
    ],
  },
  {
    title: "Qualification",
    placeholder: "Select Qualification",
    list: ["PhD", "MS / MPhil", "BS / BSc", "Intermediate / Diploma", "Other"],
  },
];

const FindJob = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="pb-12 mx-5 sm:mx-8 my-8 lg:px-16">
      <div className="my-8 mx-auto text-center flex flex-col items-center max-w-2xl">
        <img
          data-aos-duration="900"
          data-aos="zoom-in"
          src={img}
          alt="Careers at FLEXER"
          className="object-contain w-7/12 sm:w-5/12 max-w-xs"
        />
        <h1 className="font-semibold my-4 text-xl md:text-3xl text-[#181945]">
          Build Your Career at{" "}
          <span className="text-[#01a7e1] font-bold">FLEX</span>
          <span className="text-emerald-500 font-bold">ER</span>
        </h1>
        <p className="text-sm text-gray-600">
          Apply for engineering, e-commerce, design, or AI automation roles.
        </p>
      </div>

      <div data-aos-duration="900" data-aos="fade-up" className="w-full">
        <Form id="career-form" />
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 md:grid-cols-3">
          {dropDownlist.map((item) => (
            <DropdownMenu
              key={item.title}
              title={item.title}
              placeholder={item.placeholder}
              list={item.list}
            />
          ))}
        </div>
      </div>

      <FileUpload />

      <div className="mt-10">
        <label
          htmlFor="career-summary"
          className="block text-sm md:text-base font-medium text-[#181945] my-2"
        >
          About Yourself &amp; Portfolio Links :
        </label>
        <textarea
          id="career-summary"
          name="summary"
          placeholder="Share your experience, key projects, GitHub/portfolio URLs, or availability..."
          rows="8"
          className="p-4 w-full resize-none text-sm md:text-base rounded-lg border border-gray-200 bg-white my-2 focus:outline-none focus:ring-1 focus:ring-[#00A7E1] shadow-sm"
        />

        <ul className="my-4 text-sm md:text-base space-y-2">
          <li className="flex items-start gap-3 text-[#181945]">
            <CheckIcon className="w-[18px] shrink-0 mt-1" />
            <span>
              I accept the terms and privacy practices of{" "}
              <strong className="text-[#01a7e1]">
                FLEX<span className="text-emerald-500">ER</span>
              </strong>
            </span>
          </li>
          <li className="flex items-start gap-3 text-[#181945]">
            <CheckIcon className="w-[18px] shrink-0 mt-1" />
            <span>I confirm that the information provided above is accurate</span>
          </li>
        </ul>

        {submitted && (
          <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3 my-4 text-center">
            Application details validated. Our HR team (Mehmood Afridi) reviews
            qualified candidate submissions during open recruitment cycles.
          </p>
        )}

        <div className="w-full flex justify-center">
          <Button
            type="submit"
            title="Submit Application"
            className="bg-custom-gradient font-medium py-2.5 px-8 rounded-lg focus:outline-none text-white text-sm md:text-base my-3 shadow-md"
          />
        </div>
      </div>
    </form>
  );
};

export default FindJob;
