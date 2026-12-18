import featuredStudentImg from "../../assets/images/FeaturedCourses.png";
import featuredMobileImg from "../../assets/images/FeaturedCourses-mobile.png";
import { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";

import CourseCard from "../courses/CourseCard";
import { courses as coursesData } from "../../constants/courses";

const FALLBACK_FEATURED_COURSES = [
  {
    id: 1,
    title: "React - The Complete Guide",
    provider: "Meta",
    category: "Web Development",
    description:
      "Master modern React architecture, hooks, state management, and real-world frontend applications.",
    level: "Beginner",
    duration: "6 months",
    rating: 4.8,
    reviews: 125000,
    price: 49,
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
  },
  {
    id: 2,
    title: "UI/UX Design Specialization",
    provider: "Google",
    category: "Design",
    description:
      "Learn end-to-end UX research, wireframing, interactive prototyping, and design systems in Figma.",
    level: "Beginner",
    duration: "4 months",
    rating: 4.9,
    reviews: 98000,
    price: 39,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
  },
  {
    id: 3,
    title: "Python for Data Science",
    provider: "IBM",
    category: "Data Science",
    description:
      "Analyze datasets, build data pipelines, and apply Python libraries with practical projects.",
    level: "Intermediate",
    duration: "5 months",
    rating: 4.7,
    reviews: 210000,
    price: 0,
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
  },
  {
    id: 4,
    title: "Digital Marketing Strategy",
    provider: "Harvard University",
    category: "Marketing",
    description:
      "Build data-driven growth campaigns across search, content, social channels, and analytics.",
    level: "Beginner",
    duration: "3 months",
    rating: 4.6,
    reviews: 64000,
    price: 59,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
];

const STAGGER_CLASSES = [
  "xl:mt-0",
  "xl:mt-6",
  "xl:mt-1",
  "xl:mt-7",
];

const ArrowIcon = ({ className = "" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function FeaturedCourses() {
  const cardsContainerRef = useRef(null);

  const displayCourses = useMemo(() => {
    const catalog = Array.isArray(coursesData) ? coursesData : [];

    return FALLBACK_FEATURED_COURSES.map((fallbackItem, index) => {
      const matched = catalog.find(
        (item) =>
          String(item.id) === String(fallbackItem.id) ||
          item.title?.toLowerCase() === fallbackItem.title.toLowerCase()
      );

      const resolvedCourse = matched
        ? {
            ...fallbackItem,
            ...matched,
            id: matched.id,
          }
        : catalog[index] || fallbackItem;

      return {
        course: resolvedCourse,
        staggerClass: STAGGER_CLASSES[index] || "",
      };
    });
  }, []);

  useEffect(() => {
    const cards = cardsContainerRef.current?.querySelectorAll(
      ".featured-card-reveal"
    );

    if (!cards || cards.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="nx-compact-featured relative isolate overflow-x-clip bg-gradient-to-b from-white via-[#F5F8FF] to-white py-9 transition-colors duration-300 dark:from-[#060913] dark:via-[#0B0F19] dark:to-[#060913] sm:py-11">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#0043FE]/10 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#386BFF]/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage: "radial-gradient(#C9D9FF 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
      </div>

      <style>{`
        .featured-card-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 700ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 700ms cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 300ms ease;
          will-change: opacity, transform;
        }

        .featured-card-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .featured-card-reveal.is-visible:hover {
          transform: translateY(-6px);
        }

        .nx-compact-featured article > div:first-child > a > div {
          height: 8rem !important;
          min-height: 8rem !important;
        }

        .nx-compact-featured article > div:last-child {
          padding: 0.875rem !important;
        }

        .nx-compact-featured article h3 {
          margin-top: 0.5rem !important;
          height: 2.5rem !important;
          font-size: 1rem !important;
          line-height: 1.25rem !important;
        }

        .nx-compact-featured article h3 + p {
          margin-top: 0.25rem !important;
          height: 2.25rem !important;
          font-size: 0.75rem !important;
          line-height: 1.125rem !important;
        }

        .nx-compact-featured article h3 + p + div {
          margin-top: 0.5rem !important;
          height: auto !important;
          font-size: 0.75rem !important;
        }

        .nx-compact-featured article h3 + p + div + div {
          margin-top: 0.5rem !important;
          height: 2.875rem !important;
          padding: 0.5rem 0.625rem !important;
        }

        .nx-compact-featured article > div:last-child > div:last-child {
          margin-top: 0.625rem !important;
          min-height: 3.25rem !important;
          padding-top: 0.625rem !important;
        }

        .nx-compact-featured article > div:last-child > div:last-child span.text-2xl {
          font-size: 1.125rem !important;
          line-height: 1.4rem !important;
        }

        .nx-compact-featured article > div:last-child > div:last-child a {
          padding: 0.5rem 0.75rem !important;
          font-size: 0.75rem !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .featured-card-reveal,
          .featured-card-reveal.is-visible,
          .featured-card-reveal.is-visible:hover {
            opacity: 1;
            transform: none;
            transition: none;
            will-change: auto;
          }
        }
      `}</style>

      <div className="relative w-full">
        <div className="mx-auto mb-7 max-w-2xl px-4 text-center sm:mb-8 sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0043FE]/15 bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#0043FE] shadow-sm dark:border-slate-800 dark:bg-[#0B0F19] dark:text-[#386BFF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0043FE]" />
            Handpicked for You
          </span>

          <h2 className="mt-2.5 text-3xl font-black tracking-tight text-[#102A56] dark:text-white sm:text-4xl lg:text-[40px] lg:leading-[1.1]">
            Learn Skills That Move Your{" "}
            <span className="bg-gradient-to-r from-[#0043FE] to-[#386BFF] bg-clip-text text-transparent">
              Career Forward
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-slate-600 dark:text-slate-400 sm:text-base">
            Top-rated courses taught by industry leaders and world-class
            universities, chosen to help you start learning today.
          </p>
        </div>

        <div
          dir="ltr"
          className="relative flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:gap-4"
        >
          <div className="relative flex w-full justify-center px-4 lg:w-auto lg:justify-start lg:px-0">
            <div
              className="pointer-events-none absolute -top-6 left-1/2 h-40 w-56 -translate-x-1/2 rounded-full bg-[#0043FE]/20 blur-3xl dark:bg-[#386BFF]/25 lg:-top-8 lg:left-6 lg:h-48 lg:w-64 lg:translate-x-0"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-2 left-1/2 h-32 w-48 -translate-x-1/2 rounded-full bg-[#386BFF]/15 blur-2xl dark:bg-[#0043FE]/20 lg:bottom-4 lg:left-4 lg:h-36 lg:w-52 lg:translate-x-0"
              aria-hidden="true"
            />

            <img
              src={featuredMobileImg}
              alt="Learner thinking about featured courses"
              loading="lazy"
              className="relative z-10 block max-h-[300px] w-auto object-contain object-center lg:hidden"
            />

            <img
              src={featuredStudentImg}
              alt="Learner pointing toward featured courses"
              loading="lazy"
              className="relative z-10 hidden max-h-[360px] w-auto shrink-0 object-contain object-left sm:max-h-[390px] lg:block xl:max-h-[410px]"
            />
          </div>

          <div className="w-full min-w-0 flex-1 overflow-x-auto px-4 pb-2 lg:pr-6 xl:overflow-visible xl:pr-8">
            <div
              ref={cardsContainerRef}
              className="flex w-max items-start gap-3.5 pb-2 xl:grid xl:w-full xl:grid-cols-4 xl:gap-3.5 xl:pb-0"
            >
              {displayCourses.map(({ course, staggerClass }, index) => (
                <div
                  key={course.id}
                  dir="auto"
                  style={{ transitionDelay: `${index * 110}ms` }}
                  className={`featured-card-reveal w-[235px] shrink-0 sm:w-[245px] xl:w-auto xl:shrink ${staggerClass}`}
                >
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 flex justify-center px-4 sm:mt-8">
          <Link
            to="/courses"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-[#0043FE] bg-white px-7 py-2.5 text-sm font-bold text-[#0043FE] shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#0043FE] hover:text-white hover:shadow-xl hover:shadow-[#0043FE]/25 active:scale-95 dark:bg-[#0B0F19] dark:hover:bg-[#0043FE]"
          >
            View all courses
            <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedCourses;