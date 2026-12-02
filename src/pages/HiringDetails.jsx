import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "../components/Atoms";
import { details } from "../assets/data/blogs";

const HiringDetails = () => {
  const { slug } = useParams();
  const article = details.find((item) => item.slug === slug) || details[0];
  const [commentForm, setCommentForm] = useState({
    name: "",
    email: "",
    comment: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentForm.name.trim() || !commentForm.comment.trim()) return;
    setSubmitted(true);
    setCommentForm({ name: "", email: "", comment: "" });
  };

  return (
    <div className="pb-12 mx-5 sm:mx-8 my-10 lg:px-16 flex flex-col gap-6 max-w-5xl xl:mx-auto">
      <div className="flex items-center justify-between gap-4">
        <Link
          to="/blogs"
          className="text-sm font-semibold text-[#00A7E1] hover:underline"
        >
          &larr; Back to all articles
        </Link>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#00A7E1] bg-cyan-50 px-3 py-1 rounded-full">
          {article.category}
        </span>
      </div>

      <header className="flex flex-col items-start w-full">
        <h1 className="font-bold text-2xl md:text-3xl text-[#181945] leading-snug">
          {article.title}
        </h1>
        <div className="text-xs md:text-sm text-gray-500 my-2 flex flex-wrap items-center gap-2">
          <span>{article.author}</span>
          <span>|</span>
          <span>{article.readTime}</span>
        </div>
        <p className="my-3 text-sm md:text-base text-gray-700 leading-relaxed">
          {article.content}
        </p>
      </header>

      <div>
        <img
          data-aos="fade-up"
          data-aos-duration="900"
          src={article.img}
          alt={article.title}
          className="w-full max-h-[380px] object-cover rounded-2xl shadow-md"
        />
      </div>

      <div className="space-y-6 mt-2">
        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-2">
            <h2 className="font-semibold text-lg md:text-xl text-[#181945]">
              {section.heading}
            </h2>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              {section.body}
            </p>
          </section>
        ))}
      </div>

      <hr className="border-gray-200 my-6" />

      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-5/12 space-y-5">
          <div>
            <label htmlFor="comment-name" className="block text-sm font-medium mb-1">
              Name
            </label>
            <input
              id="comment-name"
              type="text"
              required
              value={commentForm.name}
              onChange={(e) =>
                setCommentForm((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="Your name"
              className="w-full h-11 text-sm rounded-lg px-4 border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#00A7E1] shadow-sm"
            />
          </div>
          <div>
            <label htmlFor="comment-email" className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              id="comment-email"
              type="email"
              value={commentForm.email}
              onChange={(e) =>
                setCommentForm((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="you@example.com"
              className="w-full h-11 text-sm rounded-lg px-4 border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#00A7E1] shadow-sm"
            />
          </div>
        </div>

        <div className="w-full md:w-7/12">
          <label htmlFor="comment-body" className="block text-sm font-medium mb-1">
            Leave a Comment or Question
          </label>
          <textarea
            id="comment-body"
            required
            rows="6"
            value={commentForm.comment}
            onChange={(e) =>
              setCommentForm((prev) => ({ ...prev, comment: e.target.value }))
            }
            placeholder="Share your thoughts or ask our engineering team..."
            className="w-full px-4 py-3 text-sm rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#00A7E1] shadow-sm"
          />
          {submitted && (
            <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 mt-2">
              Thank you for your note! For direct project inquiries, please reach
              out via our Contact page.
            </p>
          )}
          <Button
            type="submit"
            title="Submit"
            className="bg-custom-gradient font-medium py-2 px-6 rounded-lg focus:outline-none text-white text-sm mt-3"
          />
        </div>
      </form>
    </div>
  );
};

export default HiringDetails;
