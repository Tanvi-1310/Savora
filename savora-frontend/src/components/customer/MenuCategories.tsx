interface MenuCategoriesProps {
  categories: string[];
  selected: string;
  setSelected: (category: string) => void;
}

function MenuCategories({
  categories,
  selected,
  setSelected,
}: MenuCategoriesProps) {
  return (
    <div
      role="tablist"
      aria-label="Menu categories"
      className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap"
    >
      {categories.map((category) => {
        const isActive = selected === category;

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setSelected(category)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold border transition-all duration-200 ${
              isActive
                ? "bg-[#241811] text-[#F5F0E5] border-[#241811]"
                : "bg-transparent text-[#241811]/70 border-transparent hover:border-[#A3937D]/40 hover:text-[#241811]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export default MenuCategories;
