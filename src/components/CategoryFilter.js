const categories = ["All", "Government", "Merit", "Need-based", "STEM", "Women", "Scam Alert"];

export default function CategoryFilter({ selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
            selected === category
              ? "bg-[#172554] text-white border-[#172554]"
              : "bg-white text-slate-600 border-slate-200 hover:border-[#172554] hover:text-[#172554]"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
