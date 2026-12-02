import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto px-5 sm:px-8 py-10 max-w-4xl">
      <h1 className="text-3xl font-bold text-[#181945] mb-3">Privacy Policy</h1>
      <p className="text-sm text-gray-600">
        <strong>Last Updated:</strong> December 2026
      </p>

      <p className="text-gray-700 mt-4 leading-relaxed">
        <strong>FLEXER</strong> (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or
        &ldquo;our&rdquo;) is committed to protecting your privacy. This
        Privacy Policy explains how we collect, use, and safeguard information
        when you visit our website or inquire about our services, including
        custom web &amp; full-stack software development, WordPress development,
        Shopify &amp; e-commerce solutions, business management systems, and AI
        automation &amp; agent solutions.
      </p>

      <hr className="my-6 border-gray-200" />

      <section className="mb-6">
        <h2 className="text-xl font-semibold text-[#181945] mb-2">
          1. Information We Collect
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2 text-sm md:text-base">
          <li>
            <strong>Contact &amp; Inquiry Details:</strong> Name, email
            address, service interests, and project information you voluntarily
            submit through our contact or career forms.
          </li>
          <li>
            <strong>Technical Information:</strong> Standard browser, device,
            and performance telemetry needed to serve the website reliably.
          </li>
          <li>
            <strong>Project Materials:</strong> Specifications or documents you
            share during project discovery or under mutual NDA.
          </li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold text-[#181945] mb-2">
          2. How We Use Your Information
        </h2>
        <ol className="list-decimal list-inside text-gray-700 space-y-2 text-sm md:text-base">
          <li>Respond to project inquiries, proposals, and recruitment requests.</li>
          <li>Plan, build, and support requested software, e-commerce, or AI solutions.</li>
          <li>Improve website usability, security, and service documentation.</li>
          <li>Comply with applicable legal and contractual obligations.</li>
        </ol>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold text-[#181945] mb-2">
          3. Information Sharing
        </h2>
        <p className="text-gray-700 text-sm md:text-base leading-relaxed">
          FLEXER does not sell or rent your personal information. We only share
          information with trusted infrastructure providers necessary to operate
          our services or when required by law.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold text-[#181945] mb-2">
          4. Data Security &amp; Retention
        </h2>
        <p className="text-gray-700 text-sm md:text-base leading-relaxed">
          We apply appropriate technical and organizational safeguards to
          protect submitted information and retain it only for as long as
          needed to fulfill communication, service delivery, or legal
          requirements.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold text-[#181945] mb-2">
          5. Your Privacy Rights
        </h2>
        <p className="text-gray-700 text-sm md:text-base leading-relaxed">
          You may request access to, correction of, or deletion of personal
          information you have shared with us at any time via our{" "}
          <Link to="/contact" className="text-[#00A7E1] font-medium hover:underline">
            Contact page
          </Link>
          .
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold text-[#181945] mb-2">
          6. Updates to This Policy
        </h2>
        <p className="text-gray-700 text-sm md:text-base leading-relaxed">
          We may update this Privacy Policy periodically as our services evolve.
          Updates will be reflected on this page with a revised update date.
        </p>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
