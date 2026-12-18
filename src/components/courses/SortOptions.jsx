const SortOptions = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-3">
      <label
        htmlFor="course-sort"
        className="shrink-0 text-sm font-semibold text-muted"
      >
        Sort by
      </label>
      <select
        id="course-sort"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-navy outline-none transition hover:border-primary focus:border-primary focus:ring-4 focus:ring-primary/10"
      >
        <option value="recommended">Recommended</option>
        <option value="rating-desc">Rating: high to low</option>
        <option value="rating-asc">Rating: low to high</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
      </select>
    </div>
  );
};

export default SortOptions;