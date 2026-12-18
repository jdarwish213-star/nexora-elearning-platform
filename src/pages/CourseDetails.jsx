import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import CourseCard from "../components/courses/CourseCard";
import EnrollAuthModal from "../components/courses/EnrollAuthModal";
import { courses, getCourseById } from "../constants/courses";
import Navbar from "../components/Layout/Navbar";
import {
  AUTH_CHANGE_EVENT,
  DATA_CHANGE_EVENT,
  enrollInCourse,
  getEnrolledCourseIds,
} from "../components/utils/nexoraStorage";
import Footer from "../components/Layout/Footer";

const CourseDetails = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [enrolled, setEnrolled] = useState(false);
  const [justEnrolledBanner, setJustEnrolledBanner] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [bannerImageError, setBannerImageError] = useState(false);

  useEffect(() => {
    const selectedCourse = getCourseById(courseId);
    setCourse(selectedCourse || null);
    setIsLoading(false);
    setJustEnrolledBanner(false);
    setShowAuthModal(false);
    setBannerImageError(false);

    if (selectedCourse) {
      setEnrolled(getEnrolledCourseIds().includes(selectedCourse.id));
    } else {
      setEnrolled(false);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [courseId]);

  useEffect(() => {
    const syncEnrollment = () => {
      if (!course) return;
      const isNowEnrolled = getEnrolledCourseIds().includes(course.id);
      setEnrolled(isNowEnrolled);
      if (isNowEnrolled) {
        setShowAuthModal(false);
      }
    };

    window.addEventListener(AUTH_CHANGE_EVENT, syncEnrollment);
    window.addEventListener(DATA_CHANGE_EVENT, syncEnrollment);

    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncEnrollment);
      window.removeEventListener(DATA_CHANGE_EVENT, syncEnrollment);
    };
  }, [course]);

  const handleEnroll = () => {
    if (!course || enrolled) return;

    const result = enrollInCourse(course.id);

    if (result.requiresLogin) {
      setShowAuthModal(true);
      return;
    }

    setEnrolled(true);
    setJustEnrolledBanner(true);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col bg-surface dark:bg-[#05070C]">
        <Navbar className="fixed top-0 left-0 z-50 w-full max-w-none" />
        <main className="grid flex-1 place-items-center pt-24">
          <div
            className="h-12 w-12 animate-spin rounded-full border-4 border-ice border-t-primary"
            aria-label="Loading course details"
          />
        </main>
        <Footer />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex min-h-screen flex-col bg-surface dark:bg-[#05070C]">
        <Navbar className="fixed top-0 left-0 z-50 w-full max-w-none" />
        <main className="grid flex-1 place-items-center px-5 pb-16 pt-28 text-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary">
              Course not found
            </p>
            <h1 className="mt-3 text-4xl font-black text-navy">
              This course is not available.
            </h1>
            <p className="mt-3 text-muted">
              The link may be incorrect, or the course may have been removed.
            </p>
            <Link
              to="/courses"
              className="mt-6 inline-flex rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-navy"
            >
              Browse all courses
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedCourses = courses
    .filter(
      (relatedCourse) =>
        relatedCourse.category === course.category &&
        relatedCourse.id !== course.id
    )
    .slice(0, 3);

  const lessonsPerModule = Math.max(
    3,
    Math.round(course.lessons / course.curriculum.length)
  );

  const card3DClass =
    "rounded-2xl border border-border bg-card ring-1 ring-inset ring-white/75 shadow-[0_14px_30px_-8px_rgba(16,42,86,0.14),0_4px_10px_-2px_rgba(0,67,254,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(16,42,86,0.2),0_8px_16px_-4px_rgba(0,67,254,0.14)] dark:border-slate-800 dark:ring-white/10 dark:shadow-[0_16px_34px_-8px_rgba(0,0,0,0.75),0_4px_12px_-2px_rgba(0,67,254,0.18)] dark:hover:shadow-[0_24px_46px_-10px_rgba(0,0,0,0.9),0_8px_20px_-4px_rgba(56,107,255,0.26)]";

  return (
    <div className="flex min-h-screen flex-col bg-surface dark:bg-[#05070C]">
      <Navbar className="fixed top-0 left-0 z-50 w-full max-w-none" />

      <main className="flex-1 pb-20 pt-24">
        <EnrollAuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          courseId={course.id}
          courseTitle={course.title}
        />

        <section className="relative isolate overflow-hidden py-12 text-primary-foreground dark:left-1/2 dark:right-1/2 dark:w-screen dark:max-w-none dark:-translate-x-1/2 dark:bg-[#05070C] sm:py-16">
          {course.image && !bannerImageError ? (
            <img
              src={course.image}
              alt={course.title}
              onError={() => setBannerImageError(true)}
              className="pointer-events-none absolute inset-0 -z-20 h-full w-full max-w-none object-cover object-center"
            />
          ) : (
            <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-br from-navy via-primary to-sky-800" />
          )}

          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/55 dark:hidden"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-4xl dark:rounded-2xl dark:bg-[#05070C]/80 dark:p-5 dark:backdrop-blur-xs sm:dark:p-7">
              <nav aria-label="Breadcrumb" className="text-sm">
                <ol className="flex flex-wrap items-center gap-2 text-primary-foreground/80">
                  <li>
                    <Link to="/courses" className="hover:text-primary-foreground">
                      Courses
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>{course.category}</li>
                  <li aria-hidden="true">/</li>
                  <li className="text-primary-foreground" aria-current="page">
                    {course.title}
                  </li>
                </ol>
              </nav>

              <div className="mt-8">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold">
                    {course.category}
                  </span>
                  <span className="rounded-full border border-primary-foreground/25 bg-navy/40 px-3 py-1 text-xs font-bold backdrop-blur-xs">
                    {course.level}
                  </span>
                </div>

                <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
                  {course.title}
                </h1>
                <p className="mt-4 max-w-3xl text-base leading-7 text-primary-foreground/85 sm:text-lg">
                  {course.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                  <span>
                    <span className="mr-1 text-rating" aria-hidden="true">
                      ★
                    </span>
                    <strong>{course.rating}</strong> ({course.reviews.toLocaleString()} reviews)
                  </span>
                  <span>{course.students.toLocaleString()} students</span>
                  <span>By {course.instructor}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-7xl items-start gap-8 px-5 pt-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-8">
            {(justEnrolledBanner || enrolled) && (
              <div
                role="status"
                className="rounded-2xl border border-success/30 bg-success/10 p-5 text-navy ring-1 ring-inset ring-white/60 shadow-[0_14px_28px_-8px_rgba(21,128,61,0.22)] dark:ring-white/10 dark:shadow-[0_16px_32px_-8px_rgba(0,0,0,0.75)]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-success text-white shadow-md">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        className="h-6 w-6"
                        aria-hidden="true"
                      >
                        <path
                          d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    <div>
                      <p className="flex items-center gap-2 text-base font-black text-success">
                        <span>You are enrolled! Start learning with momentum</span>
                        <span aria-hidden="true">🚀</span>
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        This course has been added to your{" "}
                        <strong className="text-navy">My Learning</strong> section.
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/my-learning"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-md transition hover:bg-navy"
                  >
                    <span>Go to My Learning</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            )}

            <section className={`${card3DClass} p-6 sm:p-8`}>
              <p className="text-sm font-bold uppercase tracking-widest text-primary">
                About this course
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-navy">
                Build skills through guided practice
              </h2>
              <p className="mt-4 leading-8 text-muted">{course.description}</p>
              <p className="mt-3 leading-8 text-muted">
                Each module combines concise lessons, applied exercises, and
                feedback checkpoints so you can move from understanding the
                concept to using it in a complete project.
              </p>
            </section>

            <section className={`${card3DClass} p-6 sm:p-8`}>
              <h2 className="text-2xl font-extrabold text-navy">
                What you will learn
              </h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {course.skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-3 text-navy">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/10 text-xs font-black text-success">
                      ✓
                    </span>
                    <span className="leading-6">{skill}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className={`${card3DClass} overflow-hidden`}>
              <div className="border-b border-border p-6 sm:p-8 dark:border-slate-800">
                <p className="text-sm font-bold uppercase tracking-widest text-primary">
                  Course curriculum
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-navy">
                  {course.curriculum.length} modules · {course.lessons} lessons
                </h2>
              </div>

              <ol className="divide-y divide-border dark:divide-slate-800">
                {course.curriculum.map((module, index) => (
                  <li key={module} className="flex gap-4 p-5 sm:px-8">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ice font-black text-primary shadow-xs">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-bold text-navy">{module}</h3>
                      <p className="mt-1 text-sm text-muted">
                        {lessonsPerModule} lessons · Guided practice included
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className={`${card3DClass} p-6 sm:p-8`}>
              <p className="text-sm font-bold uppercase tracking-widest text-primary">
                Your instructor
              </p>
              <div className="mt-5 flex flex-col gap-5 sm:flex-row">
                <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-navy text-2xl font-black text-primary-foreground shadow-md">
                  {course.instructor
                    .split(" ")
                    .map((name) => name[0])
                    .join("")}
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-navy">
                    {course.instructor}
                  </h2>
                  <p className="mt-1 font-semibold text-primary">
                    {course.instructorTitle}
                  </p>
                  <p className="mt-3 leading-7 text-muted">
                    {course.instructorBio}
                  </p>
                </div>
              </div>
            </section>
          </div>

          <aside className={`${card3DClass} p-6 lg:sticky lg:top-28`}>
            <p className="text-sm text-muted">One-time course payment</p>
            <p className="mt-1 text-4xl font-black text-navy">
              {course.price === 0 ? "Free" : `$${course.price}`}
            </p>

            <button
              type="button"
              onClick={handleEnroll}
              disabled={enrolled}
              className={`mt-5 w-full rounded-xl px-5 py-3.5 font-bold transition focus:outline-none focus:ring-4 focus:ring-primary/20 ${
                enrolled
                  ? "cursor-default bg-success/10 text-success"
                  : "bg-primary text-primary-foreground shadow-[0_8px_18px_-4px_rgba(0,67,254,0.45)] hover:-translate-y-0.5 hover:bg-navy"
              }`}
            >
              {enrolled ? "✓ Enrolled" : "Enroll now"}
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="mt-3 w-full rounded-xl border border-border px-5 py-3 font-bold text-navy shadow-2xs transition hover:-translate-y-0.5 hover:border-primary hover:bg-ice hover:text-primary dark:border-slate-700"
            >
              Go back
            </button>

            <div className="mt-6 border-t border-border pt-5 dark:border-slate-800">
              <h2 className="font-extrabold text-navy">This course includes</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li>{course.lessons} on-demand lessons</li>
                <li>{course.duration} guided learning path</li>
                <li>Hands-on exercises and final project</li>
                <li>{course.language} instruction</li>
                <li>Lifetime course access</li>
              </ul>
            </div>

            <div className="mt-6 rounded-xl bg-ice p-4 shadow-inner">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary font-black text-primary-foreground shadow-xs">
                  {course.provider.slice(0, 1)}
                </span>
                <div>
                  <p className="text-xs text-muted">Certificate awarded by</p>
                  <p className="font-extrabold text-navy">{course.provider}</p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-5 text-muted">
                Complete all required modules and the final project to earn your
                shareable certificate.
              </p>
            </div>
          </aside>
        </div>

        {relatedCourses.length > 0 && (
          <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-primary">
                  Keep exploring
                </p>
                <h2 className="mt-2 text-3xl font-black text-navy">
                  Related {course.category} courses
                </h2>
              </div>
              <Link
                to="/courses"
                className="font-bold text-primary hover:text-navy"
              >
                View all courses →
              </Link>
            </div>

            <div className="mt-6 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
              {relatedCourses.map((relatedCourse) => (
                <CourseCard key={relatedCourse.id} course={relatedCourse} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default CourseDetails;