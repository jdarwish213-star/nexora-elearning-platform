import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import graduateImg from "../assets/images/courses3.png";
import CategoryFilter from "../components/courses/CategoryFilter";
import CourseCard from "../components/courses/CourseCard";
import EmptyState from "../components/courses/EmptyState";
import SearchBar from "../components/courses/SearchBar";
import SortOptions from "../components/courses/SortOptions";
import { courses as coursesData } from "../constants/courses";
import Navbar from "../components/Layout/Navbar";
import Footer from "../components/Layout/Footer";

const Courses = () => {
  const [searchParams] = useSearchParams();
  const urlSearch = searchParams.get("search") || "";

  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(urlSearch);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("recommended");
  const [selectedPrice, setSelectedPrice] = useState("All");

  useEffect(() => {
    setIsLoading(true);

    const timer = window.setTimeout(() => {
      setCourses(coursesData);
      setIsLoading(false);
    }, 250);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    setSearchTerm(urlSearch);
  }, [urlSearch]);

  const suggestions = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return [];

    return courses
      .filter((course) => course.title.toLowerCase().startsWith(query))
      .slice(0, 6);
  }, [courses, searchTerm]);

  const filteredCourses = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const result = courses.filter((course) => {
      const matchesCategory =
        selectedCategory === "All" ||
        course.category === selectedCategory;

      const searchableText = [
        course.title,
        course.provider,
        course.instructor,
        course.category,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      const matchesPrice =
        selectedPrice === "All" ||
        (selectedPrice === "Free" && course.price === 0) ||
        (selectedPrice === "Paid" && course.price > 0);

      return matchesCategory && matchesSearch && matchesPrice;
    });

    return [...result].sort((a, b) => {
      switch (sortOption) {
        case "price-asc":
          return a.price - b.price;

        case "price-desc":
          return b.price - a.price;

        case "rating-asc":
          return a.rating - b.rating;

        case "rating-desc":
          return b.rating - a.rating || b.reviews - a.reviews;

        default:
          return (
            Number(Boolean(b.featured)) -
              Number(Boolean(a.featured)) ||
            b.rating - a.rating
          );
      }
    });
  }, [
    courses,
    searchTerm,
    selectedCategory,
    selectedPrice,
    sortOption,
  ]);

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSortOption("recommended");
    setSelectedPrice("All");
  };

  const priceFilters = ["All", "Free", "Paid"];

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-surface dark:bg-[#05070C]">
      <Navbar className="fixed top-0 left-0 z-50 w-full max-w-none" />

      <main className="flex-1 pb-14 pt-20 sm:pb-20 sm:pt-24">
        <section className="relative isolate overflow-hidden bg-navy py-10 text-primary-foreground dark:bg-[#05070C] dark:text-slate-50 sm:py-16">
          <div
            className="absolute -right-20 -top-28 h-64 w-64 rounded-full border border-primary-foreground/10 dark:border-white/10 sm:h-80 sm:w-80"
            aria-hidden="true"
          />

          <div
            className="absolute -bottom-36 left-1/4 h-64 w-64 rounded-full bg-primary/30 blur-3xl dark:bg-primary/20 sm:h-80 sm:w-80"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12 dark:rounded-3xl dark:bg-[#0B0F19]/85 dark:p-5 dark:backdrop-blur-xs sm:dark:p-8">
              <div className="flex min-w-0 flex-col justify-center lg:col-span-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/70 dark:text-slate-400 sm:text-sm sm:tracking-[0.2em]">
                  Nexora learning catalog
                </p>

                <h1 className="mt-2.5 max-w-3xl text-3xl font-black leading-tight sm:mt-3 sm:text-4xl lg:text-5xl">
                  Find the course that moves you forward.
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-primary-foreground/75 dark:text-slate-300 sm:mt-4 sm:text-lg sm:leading-7">
                  Explore practical learning paths from leading universities and
                  technology companies, with a certificate for every completed course.
                </p>

                <div className="mt-6 w-full max-w-3xl sm:mt-8">
                  <SearchBar
                    value={searchTerm}
                    onChange={setSearchTerm}
                    suggestions={suggestions}
                    onSelect={(course) => setSearchTerm(course.title)}
                  />
                </div>
              </div>

              <div className="flex justify-center lg:col-span-4 lg:justify-end">
                <img
                  src={graduateImg}
                  alt="Graduate holding diploma"
                  className="h-auto max-h-[240px] w-auto max-w-full object-contain sm:max-h-[340px] lg:max-h-[400px]"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onChange={setSelectedCategory}
          />

          <div className="mt-6 flex flex-col gap-4 border-y border-border py-4 dark:border-slate-800 sm:mt-8 sm:gap-5 sm:py-5">
            <div className="min-w-0">
              <h2 className="text-xl font-extrabold text-navy sm:text-2xl">
                {selectedCategory === "All"
                  ? "All courses"
                  : `${selectedCategory} courses`}
              </h2>

              <p className="mt-1 text-xs text-muted sm:text-sm" aria-live="polite">
                {isLoading
                  ? "Loading courses..."
                  : `${filteredCourses.length} ${
                      filteredCourses.length === 1 ? "course" : "courses"
                    } found`}
              </p>
            </div>

            <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-semibold text-muted sm:text-sm">
                  Price:
                </span>

                <div
                  className="flex flex-wrap items-center gap-1 rounded-xl border border-border bg-card p-1 dark:border-slate-800"
                  aria-label="Filter courses by price"
                >
                  {priceFilters.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setSelectedPrice(filter)}
                      aria-pressed={selectedPrice === filter}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 sm:px-4 sm:py-2 sm:text-sm ${
                        selectedPrice === filter
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted hover:bg-muted/10 hover:text-navy"
                      }`}
                    >
                      {filter === "Free" ? (
                        <span className="flex items-center gap-1.5">
                          <span>Free</span>
                        </span>
                      ) : filter === "Paid" ? (
                        <span className="flex items-center gap-1.5">
                          <span>Paid</span>
                        </span>
                      ) : (
                        "All"
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-start">
                <span className="whitespace-nowrap text-xs font-semibold text-muted sm:text-sm">
                  Sort by:
                </span>

                <div className="min-w-0 flex-1 sm:flex-initial">
                  <SortOptions
                    value={sortOption}
                    onChange={setSortOption}
                  />
                </div>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <div
                  key={index}
                  className="h-[420px] animate-pulse rounded-2xl border border-border bg-card dark:border-slate-800 sm:h-[500px]"
                  aria-label="Loading course"
                />
              ))}
            </div>
          ) : filteredCourses.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 items-stretch gap-5 sm:mt-8 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="mt-6 sm:mt-8">
              <EmptyState onReset={resetFilters} />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Courses;