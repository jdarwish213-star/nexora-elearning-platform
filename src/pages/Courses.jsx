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
    <div className="flex min-h-screen flex-col bg-surface dark:bg-[#05070C]">
      <Navbar className="fixed top-0 left-0 z-50 w-full max-w-none" />

      <main className="flex-1 pb-20 pt-24">
        <section className="relative isolate overflow-hidden bg-navy py-14 text-primary-foreground dark:bg-[#05070C] dark:text-slate-50 sm:py-16">
          <div
            className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-primary-foreground/10 dark:border-white/10"
            aria-hidden="true"
          />

          <div
            className="absolute -bottom-36 left-1/4 h-80 w-80 rounded-full bg-primary/30 blur-3xl dark:bg-primary/20"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12 dark:rounded-3xl dark:bg-[#0B0F19]/85 dark:p-6 dark:backdrop-blur-xs sm:dark:p-8">
              <div className="flex flex-col justify-center lg:col-span-8">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground/70 dark:text-slate-400">
                  Nexora learning catalog
                </p>

                <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
                  Find the course that moves you forward.
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-7 text-primary-foreground/75 dark:text-slate-300 sm:text-lg">
                  Explore practical learning paths from leading universities and
                  technology companies, with a certificate for every completed course.
                </p>

                <div className="mt-8 max-w-3xl">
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
                  className="h-auto max-h-[340px] w-auto max-w-full object-contain sm:max-h-[380px] lg:max-h-[400px]"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onChange={setSelectedCategory}
          />

          <div className="mt-8 flex flex-col gap-5 border-y border-border py-5 dark:border-slate-800">
            <div>
              <h2 className="text-2xl font-extrabold text-navy">
                {selectedCategory === "All"
                  ? "All courses"
                  : `${selectedCategory} courses`}
              </h2>

              <p className="mt-1 text-sm text-muted" aria-live="polite">
                {isLoading
                  ? "Loading courses..."
                  : `${filteredCourses.length} ${
                      filteredCourses.length === 1 ? "course" : "courses"
                    } found`}
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm font-semibold text-muted">
                  Price:
                </span>

                <div
                  className="flex items-center gap-1 rounded-xl border border-border bg-card p-1 dark:border-slate-800"
                  aria-label="Filter courses by price"
                >
                  {priceFilters.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setSelectedPrice(filter)}
                      aria-pressed={selectedPrice === filter}
                      className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 ${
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

              <div className="flex items-center gap-2">
                <span className="whitespace-nowrap text-sm font-semibold text-muted">
                  Sort by:
                </span>

                <SortOptions
                  value={sortOption}
                  onChange={setSortOption}
                />
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <div
                  key={index}
                  className="h-[500px] animate-pulse rounded-2xl border border-border bg-card dark:border-slate-800"
                  aria-label="Loading course"
                />
              ))}
            </div>
          ) : filteredCourses.length > 0 ? (
            <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="mt-8">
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