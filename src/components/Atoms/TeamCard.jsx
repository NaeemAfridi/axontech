const TeamCard = ({
  name,
  initials,
  position,
  summary,
  skills = [],
  tenure,
  isFormer = false,
  accent = "from-[#00A7E1] to-[#0284C7]",
}) => {
  return (
    <article
      data-aos="fade-up"
      data-aos-duration="900"
      className={`w-full bg-white rounded-2xl overflow-hidden shadow-md border flex flex-col justify-between p-6 ${
        isFormer ? "border-slate-200 bg-slate-50/60" : "border-gray-100"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${accent} text-white font-bold text-lg flex items-center justify-center shrink-0 shadow-sm`}
            aria-hidden="true"
          >
            {initials}
          </div>
          {tenure && (
            <span
              className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
                isFormer
                  ? "bg-slate-100 text-slate-700 border-slate-300"
                  : "bg-cyan-50 text-[#0369A1] border-cyan-200"
              }`}
            >
              {tenure}
            </span>
          )}
        </div>

        <h3 className="font-bold text-lg text-[#181945]">{name}</h3>
        <p className="text-sm font-medium text-[#00A7E1] mt-0.5 mb-2">
          {position}
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">{summary}</p>
      </div>

      {skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-gray-100">
          {skills.map((skill) => (
            <span
              key={skill}
              className="text-[11px] font-medium bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </article>
  );
};

export default TeamCard;
