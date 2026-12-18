
import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const SearchBar = ({ value, onChange, suggestions, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState(null);

  const searchRef = useRef(null);

  const showSuggestions =
    isOpen && value.trim().length > 0 && suggestions.length > 0;

  // Keep suggestions positioned directly below the search bar.
  useLayoutEffect(() => {
    if (!showSuggestions || !searchRef.current) {
      setDropdownPosition(null);
      return;
    }

    const updatePosition = () => {
      if (!searchRef.current) return;

      const rect = searchRef.current.getBoundingClientRect();

      setDropdownPosition({
        top: rect.bottom + 8,
        left: rect.left,
        width: rect.width,
      });
    };

    updatePosition();

    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [showSuggestions]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsOpen(false);
  };

  return (
    <div
      ref={searchRef}
      className="relative w-full"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <form
        role="search"
        onSubmit={handleSubmit}
        className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-2 shadow-sm transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 sm:flex-row sm:items-center sm:rounded-full"
      >
        <label htmlFor="course-search" className="sr-only">
          Search courses by name
        </label>

        <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5 shrink-0 text-muted"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>

          <input
            id="course-search"
            type="search"
            value={value}
            onChange={(event) => {
              onChange(event.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setIsOpen(false);
              }
            }}
            placeholder="What do you want to learn?"
            autoComplete="off"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={showSuggestions}
            aria-controls="course-suggestions"
            className="min-w-0 flex-1 bg-transparent text-base text-navy outline-none placeholder:text-muted"
          />

          {value && (
            <button
              type="button"
              onClick={() => {
                onChange("");
                setIsOpen(false);
              }}
              className="rounded-full px-2 py-1 text-sm font-semibold text-muted transition hover:bg-ice hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary"
            >
              Clear
            </button>
          )}
        </div>

        <button
          type="submit"
          className="rounded-xl bg-primary px-7 py-3 font-bold text-primary-foreground transition hover:bg-navy focus:outline-none focus:ring-4 focus:ring-primary/20 sm:rounded-full"
        >
          Search
        </button>
      </form>

      {/* Suggestions rendered above the entire page */}
      {showSuggestions &&
        dropdownPosition &&
        createPortal(
          <div
            className="overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-2xl"
            style={{
              position: "fixed",
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              width: dropdownPosition.width,
              zIndex: 99999,
              maxHeight: "min(420px, 60vh)",
              overflowY: "auto",
            }}
          >
            <p className="px-3 pb-2 pt-1 text-xs font-bold uppercase tracking-wider text-muted">
              Suggested courses
            </p>

            <ul
              id="course-suggestions"
              role="listbox"
              className="space-y-1"
            >
              {suggestions.map((course) => (
                <li key={course.id} role="option" aria-selected="false">
                  <button
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                      onSelect(course);
                      setIsOpen(false);
                    }}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3 text-left transition hover:bg-ice focus:bg-ice focus:outline-none"
                  >
                    <span className="min-w-0">
                      <span className="block font-semibold text-navy">
                        {course.title}
                      </span>

                      <span className="mt-0.5 block text-xs text-muted">
                        {course.category} · {course.provider}
                      </span>
                    </span>

                    <span className="shrink-0 text-primary" aria-hidden="true">
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>,
          document.body
        )}
    </div>
  );
};

export default SearchBar;
