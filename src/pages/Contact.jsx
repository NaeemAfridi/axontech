import { useState } from "react";
import { FiClock, FiLayers, FiMessageSquare } from "react-icons/fi";
import { Button } from "../components/Atoms";

const serviceOptions = [
  "Custom Web & Software Development",
  "Full-Stack Web Applications",
  "WordPress Development",
  "Shopify & E-commerce Solutions",
  "AI Automation & Workflow Integration",
  "Custom AI Agents / Chatbots",
  "AI Translation & Multilingual Agents",
  "Business Management System",
  "API Integration & System Development",
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: serviceOptions[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      service: serviceOptions[0],
      message: "",
    });
  };

  return (
    <div className="pb-12 mx-5 sm:mx-8 my-10 lg:px-16">
      <div className="my-6 mx-auto text-center flex flex-col items-center max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#00A7E1]">
          Contact FLEXER
        </span>
        <h1 className="font-semibold my-2 text-2xl md:text-3xl text-[#181945]">
          Tell Us About Your Project
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Share your requirements for web platforms, e-commerce storefronts, or
          AI automation workflows and our team will review your scope.
        </p>
      </div>

      <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Info Side */}
        <div
          data-aos="fade-right"
          data-aos-duration="900"
          className="md:col-span-5 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 space-y-6"
        >
          <div>
            <h2 className="text-xl font-semibold text-[#181945]">
              How We Start Every Project
            </h2>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              Whether you need a production web application, a Shopify or
              WordPress build, or custom AI agents, we align on scope and
              milestones before development begins.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <FiLayers className="w-5 h-5 text-[#00A7E1] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#181945]">Core Focus Areas</p>
                <p className="text-gray-600">
                  Full-Stack Web Apps, WordPress, Shopify &amp; Marketplaces, AI
                  Automation &amp; Agents
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FiClock className="w-5 h-5 text-[#00A7E1] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#181945]">Discovery Process</p>
                <p className="text-gray-600">
                  Scope review, technical architecture recommendation, and clear
                  delivery roadmap.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FiMessageSquare className="w-5 h-5 text-[#00A7E1] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#181945]">NDA Ready</p>
                <p className="text-gray-600">
                  Confidential project discussions and source ownership from day
                  one.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Side */}
        <form
          onSubmit={handleSubmit}
          data-aos="fade-left"
          data-aos-duration="900"
          className="md:col-span-7 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 space-y-4"
        >
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-[#181945] mb-1">
              Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="Enter your name"
              className="border border-gray-300 rounded-lg px-3.5 py-2.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#00A7E1] w-full text-sm"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-[#181945] mb-1">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="you@company.com"
              className="border border-gray-300 rounded-lg px-3.5 py-2.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#00A7E1] w-full text-sm"
            />
          </div>

          <div>
            <label htmlFor="contact-service" className="block text-sm font-medium text-[#181945] mb-1">
              Service Area
            </label>
            <select
              id="contact-service"
              value={formData.service}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, service: e.target.value }))
              }
              className="border border-gray-300 rounded-lg px-3.5 py-2.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#00A7E1] w-full text-sm"
            >
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-[#181945] mb-1">
              Project Details
            </label>
            <textarea
              id="contact-message"
              required
              rows="5"
              value={formData.message}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, message: e.target.value }))
              }
              placeholder="Describe your goals, timeline, and key features..."
              className="border border-gray-300 rounded-lg px-3.5 py-2.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#00A7E1] w-full text-sm"
            />
          </div>

          {submitted && (
            <p className="text-xs sm:text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5">
              Thank you! Your inquiry details have been recorded locally for
              review.
            </p>
          )}

          <div className="pt-2">
            <Button
              type="submit"
              title="Send Inquiry"
              className="bg-custom-gradient font-medium py-2.5 px-6 rounded-lg focus:outline-none text-white text-sm shadow-md"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
