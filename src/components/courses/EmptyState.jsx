const EmptyState = ({ onReset }) => {
  return (
    <div className="rounded-3xl border border-dashed border-primary/30 bg-card px-6 py-16 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ice text-primary">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-8 w-8"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5M8 11h6" />
        </svg>
      </div>
      <h2 className="mt-5 text-2xl font-extrabold text-navy">
        No courses found
      </h2>
      <p className="mx-auto mt-2 max-w-md text-muted">
        Try a different course name or reset the filters to explore the full
        catalog.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-navy focus:outline-none focus:ring-4 focus:ring-primary/20"
      >
        Reset search and filters
      </button>
    </div>
  );
};

export default EmptyState;