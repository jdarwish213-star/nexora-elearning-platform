import { CATEGORIES, getCategoryCount } from "../../constants/courses";

const CategoryFilter = ({ selectedCategory, onChange }) => {
  return (
    <section aria-labelledby="category-filter-title">
      <h2
        id="category-filter-title"
        className="mb-3 text-sm font-bold uppercase tracking-wider text-muted"
      >
        Browse by category
      </h2>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(category)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-primary/15 ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground shadow-md"
                  : "border-border bg-card text-navy hover:border-primary hover:bg-ice hover:text-primary"
              }`}
            >
              <span>{category === "All" ? "All courses" : category}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive
                    ? "bg-primary-foreground/15 text-primary-foreground"
                    : "bg-surface text-muted"
                }`}
              >
                {getCategoryCount(category)}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default CategoryFilter;