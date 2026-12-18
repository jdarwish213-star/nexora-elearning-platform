import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Layout/Navbar";
import { courses } from "../constants/courses";
import {
  AUTH_CHANGE_EVENT,
  DATA_CHANGE_EVENT,
  getCurrentUser,
  getEnrolledCourseIds,
  requestLogin,
} from "../components/utils/nexoraStorage";

const MyLearning = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => getCurrentUser());
  const [enrolledIds, setEnrolledIds] = useState(() => getEnrolledCourseIds());

  useEffect(() => {
    const sync = () => {
      setUser(getCurrentUser());
      setEnrolledIds(getEnrolledCourseIds());
    };

    window.addEventListener(AUTH_CHANGE_EVENT, sync);
    window.addEventListener(DATA_CHANGE_EVENT, sync);

    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, sync);
      window.removeEventListener(DATA_CHANGE_EVENT, sync);
    };
  }, []);

  const enrolledCourses = useMemo(
    () => courses.filter((course) => enrolledIds.includes(course.id)),
    [enrolledIds]
  );

  return (
    <main className="min-h-screen bg-surface pb-20 pt-24 text-navy transition-colors duration-300 dark:bg-[#060913] dark:text-slate-100">
      <Navbar className="fixed top-0 left-0 w-full max-w-none" />

      <section className="bg-navy py-12 text-primary-foreground dark:border-b dark:border-slate-800/80 dark:bg-[#0B0F19]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary-foreground/70 dark:text-slate-400">
                Nexora Learning Dashboard
              </p>
              <h1 className="mt-2 text-3xl font-black sm:text-4xl dark:text-white">
                My Learning
              </h1>
            </div>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:bg-primary-foreground/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <span aria-hidden="true">←</span>
              <span>Go back</span>
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
        {!user ? (
          <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-sm dark:border-slate-800 dark:bg-[#0B0F19]">
            <h2 className="text-2xl font-extrabold text-navy dark:text-white">
              Sign in to view your enrolled courses
            </h2>
            <p className="mx-auto mt-2 max-w-md text-muted dark:text-slate-400">
              Your enrolled courses stay with your session and clear on sign out.
            </p>
            <button
              type="button"
              onClick={() => requestLogin({ redirectTo: "/my-learning" })}
              className="mt-6 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-navy dark:hover:bg-[#386BFF]"
            >
              Sign in
            </button>
          </div>
        ) : enrolledCourses.length > 0 ? (
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm dark:border-slate-800 dark:bg-[#0B0F19]">
            <div className="grid grid-cols-1 border-b border-border bg-surface/70 px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-muted dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto]">
              <span>Course</span>
              <span>Progress</span>
              <span className="hidden md:inline">Action</span>
            </div>

            <ul className="divide-y divide-border dark:divide-slate-800">
              {enrolledCourses.map((course) => {
                const progress = 0;

                return (
                  <li
                    key={course.id}
                    className="grid grid-cols-1 items-center gap-4 px-6 py-5 transition hover:bg-ice/35 dark:hover:bg-slate-900/70 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto]"
                  >
                    <div className="min-w-0">
                      <Link
                        to={`/courses/${course.id}`}
                        className="group inline-flex items-center gap-2 text-lg font-extrabold text-navy transition hover:text-primary dark:text-slate-100 dark:hover:text-[#386BFF]"
                      >
                        <span className="truncate">{course.title}</span>
                        <span
                          className="shrink-0 text-primary opacity-75 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                          aria-hidden="true"
                        >
                          →
                        </span>
                      </Link>
                      <p className="mt-1 text-xs font-medium text-muted dark:text-slate-400">
                        {course.category} · {course.provider}
                      </p>
                    </div>

                    <div className="w-full max-w-md">
                      <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                        <span className="text-muted dark:text-slate-400">Progress</span>
                        <span className="text-navy dark:text-slate-200">{progress}%</span>
                      </div>
                      <div
                        role="progressbar"
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${course.title} progress`}
                        className="h-2.5 w-full overflow-hidden rounded-full bg-ice dark:bg-slate-800"
                      >
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center md:justify-end">
                      <Link
                        to={`/courses/${course.id}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-bold text-navy transition hover:border-primary hover:bg-ice hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#386BFF] dark:hover:bg-slate-800 dark:hover:text-white"
                      >
                        <span>Open course</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-primary/30 bg-card px-6 py-16 text-center dark:border-slate-700 dark:bg-[#0B0F19]">
            <h2 className="text-2xl font-extrabold text-navy dark:text-white">
              No enrolled courses yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-muted dark:text-slate-400">
              Open a course and click Enroll now to start your learning path.
            </p>
            <Link
              to="/courses"
              className="mt-6 inline-flex rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-navy dark:hover:bg-[#386BFF]"
            >
              Explore courses
            </Link>
          </div>
        )}
      </div>
    </main>
  );
};

export default MyLearning;