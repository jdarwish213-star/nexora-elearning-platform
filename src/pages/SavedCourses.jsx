import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Layout/Navbar";
import CourseCard from "../components/courses/CourseCard";
import { courses } from "../constants/courses";
import {
  AUTH_CHANGE_EVENT,
  DATA_CHANGE_EVENT,
  getCurrentUser,
  getSavedCourseIds,
  requestLogin,
} from "../components/utils/nexoraStorage";

const SavedCourses = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => getCurrentUser());
  const [savedIds, setSavedIds] = useState(() => getSavedCourseIds());

  useEffect(() => {
    const sync = () => {
      setUser(getCurrentUser());
      setSavedIds(getSavedCourseIds());
    };

    window.addEventListener(AUTH_CHANGE_EVENT, sync);
    window.addEventListener(DATA_CHANGE_EVENT, sync);

    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, sync);
      window.removeEventListener(DATA_CHANGE_EVENT, sync);
    };
  }, []);

  const savedCourses = useMemo(
    () => courses.filter((course) => savedIds.includes(course.id)),
    [savedIds]
  );

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-surface pb-16 pt-20 text-navy transition-colors duration-300 dark:bg-[#060913] dark:text-slate-100 sm:pb-20 sm:pt-24">
      <Navbar className="fixed top-0 left-0 z-50 w-full max-w-none" />

      <section className="w-full bg-navy py-9 text-primary-foreground dark:border-b dark:border-slate-800/80 dark:bg-[#0B0F19] sm:py-12">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-widest text-primary-foreground/70 dark:text-slate-400">
                Nexora Saved List
              </p>
              <h1 className="mt-1.5 text-2xl font-black tracking-tight sm:mt-2 sm:text-4xl dark:text-white">
                Saved Courses
              </h1>
            </div>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:bg-primary-foreground/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <span aria-hidden="true">←</span>
              <span>Go back</span>
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 pt-7 sm:px-6 sm:pt-10 lg:px-8">
        {!user ? (
          <div className="rounded-3xl border border-border bg-card px-5 py-10 text-center shadow-sm dark:border-slate-800 dark:bg-[#0B0F19] sm:p-10">
            <h2 className="text-xl font-extrabold text-navy dark:text-white sm:text-2xl">
              Sign in to view your saved courses
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted dark:text-slate-400 sm:text-base">
              Your saved courses stay with your session and clear on sign out.
            </p>
            <button
              type="button"
              onClick={() => requestLogin({ redirectTo: "/saved-courses" })}
              className="mt-6 w-full rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition hover:bg-navy dark:hover:bg-[#386BFF] sm:w-auto"
            >
              Sign in
            </button>
          </div>
        ) : savedCourses.length > 0 ? (
          <>
            <p className="mb-5 text-xs font-semibold text-muted dark:text-slate-400 sm:mb-6 sm:text-sm">
              {savedCourses.length}{" "}
              {savedCourses.length === 1 ? "course" : "courses"} saved
            </p>
            <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
              {savedCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-primary/30 bg-card px-5 py-12 text-center dark:border-slate-700 dark:bg-[#0B0F19] sm:px-6 sm:py-16">
            <h2 className="text-xl font-extrabold text-navy dark:text-white sm:text-2xl">
              No saved courses yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted dark:text-slate-400 sm:text-base">
              Click the bookmark icon on any course card to save it for later.
            </p>
            <Link
              to="/courses"
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition hover:bg-navy dark:hover:bg-[#386BFF] sm:w-auto"
            >
              Browse courses
            </Link>
          </div>
        )}
      </div>
    </main>
  );
};

export default SavedCourses;