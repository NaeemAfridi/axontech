import { useState } from "react";
import { Link } from "react-router-dom";
import { Button, Logo } from "../Atoms";
import { Youtube, Facebook, LinkedIn, Instagram } from "../../assets/icons";

export default function Footer() {
  const [callbackContact, setCallbackContact] = useState("");
  const [callbackSent, setCallbackSent] = useState(false);

  const handleCallbackSubmit = (e) => {
    e.preventDefault();
    if (!callbackContact.trim()) return;
    setCallbackSent(true);
    setCallbackContact("");
  };

  return (
    <footer className="w-full px-3 bg-[#e3fcef] flex justify-center text-center lg:text-left lg:px-16">
      <div className="w-full p-6">
        <div className="w-full grid md:grid-cols-2 justify-items-center lg:grid-cols-5 gap-6">
          {/* Logo & Brand Summary */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2 flex flex-col items-center md:items-start">
            <Link to="/">
              <Logo />
            </Link>
            <p className="mb-4 mt-2 text-sm text-gray-600 max-w-sm leading-relaxed">
              FLEXER engineers custom web applications, WordPress &amp; Shopify
              storefronts, business management systems, and intelligent AI
              agents.
            </p>
            <div className="flex gap-2" aria-label="Social media icons">
              <Facebook />
              <LinkedIn />
              <Youtube />
              <Instagram />
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="w-full col-span-2 md:col-span-1 lg:col-span-2 flex justify-center gap-10">
            <div className="mb-4 text-sm text-start">
              <h5 className="mb-2.5 font-bold uppercase text-neutral-800">
                Company
              </h5>
              <ul className="mb-0 list-none space-y-2">
                <li>
                  <Link to="/" className="text-gray-600 hover:text-[#00A7E1]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="text-gray-600 hover:text-[#00A7E1]">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link to="/aboutus" className="text-gray-600 hover:text-[#00A7E1]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/blogs" className="text-gray-600 hover:text-[#00A7E1]">
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link to="/testimonials" className="text-gray-600 hover:text-[#00A7E1]">
                    Delivery Standards
                  </Link>
                </li>
              </ul>
            </div>

            <div className="mb-4 text-sm text-start">
              <h5 className="mb-2.5 font-bold uppercase text-neutral-800">
                Support
              </h5>
              <ul className="mb-0 list-none space-y-2">
                <li>
                  <Link to="/findjob" className="text-gray-600 hover:text-[#00A7E1]">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-gray-600 hover:text-[#00A7E1]">
                    Start a Project
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="text-gray-600 hover:text-[#00A7E1]">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Callback */}
          <div className="w-full px-2 mb-4 text-sm text-gray-600 flex flex-col col-span-2 md:col-span-2 lg:col-span-1 lg:items-start items-center">
            <h5 className="mb-2.5 font-bold uppercase text-neutral-800">
              Quick Inquiry
            </h5>
            <form
              onSubmit={handleCallbackSubmit}
              className="flex flex-col items-center lg:items-start w-full max-w-xs"
            >
              <input
                type="text"
                id="footer-field"
                name="footer-field"
                required
                value={callbackContact}
                onChange={(e) => setCallbackContact(e.target.value)}
                placeholder="Email or Phone Number"
                className="w-full bg-white rounded border border-[#00A7E1] focus:ring-2 focus:ring-cyan-200 text-sm outline-none text-gray-700 py-1.5 px-3"
              />
              <Button
                type="submit"
                className="bg-custom-gradient font-medium inline-flex items-center border-0 py-2 px-4 rounded-lg focus:outline-none text-white text-xs my-3"
                title="Request a Call Back"
              />
              {callbackSent && (
                <span className="text-xs text-emerald-700">
                  Request noted. You can also share full scope on our Contact
                  page.
                </span>
              )}
            </form>
          </div>
        </div>

        <div className="border-t border-emerald-200/70 mt-4 pt-4 text-center text-xs text-gray-600">
          &copy; {new Date().getFullYear()} FLEXER. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
