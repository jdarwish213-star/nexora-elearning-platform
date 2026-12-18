import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CourseCover from "./CourseCover";
import {
  AUTH_CHANGE_EVENT,
  DATA_CHANGE_EVENT,
  getSavedCourseIds,
  requestLogin,
  toggleSavedCourse,
} from "../utils/nexoraStorage";

const getProviderInitials = (provider) => {
  const words = (provider || "NX")
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length > 1) {
    return `${words[0][0] || ""}${words[1][0] || ""}`.toUpperCase();
  }
  return (words[0]?.slice(0, 2) || "NX").toUpperCase();
};

const ProviderIcon = ({ provider, logoUrl }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [provider, logoUrl]);

  if (logoUrl && !failed) {
    return (
      <img
        src={logoUrl}
        alt={`${provider} logo`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-9 w-9 object-contain"
      />
    );
  }

  return (
    <div
      className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/12 text-primary dark:bg-[#386BFF]/15 dark:text-[#386BFF]"
      aria-hidden="true"
    >
      <span className="text-[11px] font-black tracking-tight">
        {getProviderInitials(provider)}
      </span>
    </div>
  );
};

const CourseCard = ({ course }) => {
  const [isSaved, setIsSaved] = useState(() =>
    getSavedCourseIds().includes(course.id)
  );

  useEffect(() => {
    const syncSavedState = () => {
      setIsSaved(getSavedCourseIds().includes(course.id));
    };

    syncSavedState();
    window.addEventListener(AUTH_CHANGE_EVENT, syncSavedState);
    window.addEventListener(DATA_CHANGE_EVENT, syncSavedState);

    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncSavedState);
      window.removeEventListener(DATA_CHANGE_EVENT, syncSavedState);
    };
  }, [course.id]);

  const handleBookmark = () => {
    const result = toggleSavedCourse(course.id);

    if (result.requiresLogin) {
      requestLogin({ type: "bookmark", courseId: course.id });
      return;
    }

    setIsSaved(result.isSaved);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
      <div className="relative shrink-0">
        <Link
          to={`/courses/${course.id}`}
          aria-label={`View details for ${course.title}`}
          className="block focus:outline-none focus:ring-4 focus:ring-primary/20"
        >
          <CourseCover course={course} />
        </Link>

        <button
          type="button"
          onClick={handleBookmark}
          aria-label={
            isSaved
              ? `Remove ${course.title} from saved courses`
              : `Save ${course.title}`
          }
          aria-pressed={isSaved}
          className={`absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full shadow-md backdrop-blur-md transition duration-300 hover:scale-110 ${
            isSaved
              ? "bg-primary text-white"
              : "bg-white/90 text-navy hover:bg-white"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill={isSaved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path
              d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-3.75L6 21V4.75Z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex h-7 shrink-0 items-center justify-between gap-3 text-xs">
          <span className="rounded-full bg-ice px-3 py-1 font-bold text-primary">
            {course.level}
          </span>

          <span className="truncate font-semibold text-muted">
            {course.duration}
          </span>
        </div>

        <h3 className="mt-4 h-14 shrink-0 overflow-hidden text-xl font-extrabold leading-7 text-navy">
          <Link
            to={`/courses/${course.id}`}
            className="line-clamp-2 transition hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {course.title}
          </Link>
        </h3>

        <p className="mt-2 h-12 shrink-0 overflow-hidden line-clamp-2 text-sm leading-6 text-muted">
          {course.description}
        </p>

        <div className="mt-4 flex h-5 shrink-0 items-center gap-2 text-sm">
          <span className="text-rating" aria-hidden="true">
            ★
          </span>

          <span className="font-bold text-navy">
            {course.rating > 0 ? course.rating.toFixed(1) : "New"}
          </span>

          <span className="truncate text-muted">
            ({course.reviews.toLocaleString()} reviews)
          </span>
        </div>

        <div className="mt-4 flex h-[58px] shrink-0 items-center gap-3 rounded-xl bg-surface px-3 py-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center">
            <ProviderIcon
              provider={course.provider}
              logoUrl={course.providerLogo}
            />
          </div>

          <div className="min-w-0 flex-1">
            <span className="block text-[10px] font-medium text-muted">
              Provided by
            </span>

            <span className="block truncate text-sm font-bold text-navy">
              {course.provider}
            </span>
          </div>
        </div>

        <div className="mt-auto flex min-h-[76px] items-center justify-between gap-4 border-t border-border pt-4">
          <div className="min-w-0">
            <span className="block text-xs text-muted">Course price</span>

            <span className="text-2xl font-black text-navy">
              {course.price === 0 ? "Free" : `$${course.price}`}
            </span>
          </div>

          <Link
            to={`/courses/${course.id}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition group-hover:bg-navy focus:outline-none focus:ring-4 focus:ring-primary/20"
          >
            View details
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default CourseCard;