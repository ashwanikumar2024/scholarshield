export default function SectionHeading({ title, subtitle, centered = true }) {
  return (
    <div className={`mb-10 ${centered ? "text-center" : ""}`}>
      <h2 className="text-2xl sm:text-3xl font-bold text-[#172554] mb-3">{title}</h2>
      {subtitle && (
        <p className={`text-slate-500 text-base max-w-2xl ${centered ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
