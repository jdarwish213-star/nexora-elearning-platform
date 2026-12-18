
import { useState } from "react";

const CourseCover = ({ course, large = false }) => {
  const [imageError, setImageError] = useState(false);

  const imageClasses = large
    ? "min-h-64 rounded-3xl"
    : "h-44 rounded-t-2xl";

  return (
    <div
      className={`group relative isolate overflow-hidden bg-slate-200 ${imageClasses}`}
      role="img"
      aria-label={`${course.title} course cover`}
    >
      {course.image && !imageError ? (
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy via-primary to-sky-700">
          <span className="text-sm font-semibold text-white/80">
            {course.category}
          </span>
        </div>
      )}

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />

      {/* Course Information */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-5 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/75">
          {course.category}
        </p>

        <p className="mt-1 text-sm font-semibold">
          Professional certificate included
        </p>
      </div>
    </div>
  );
};

export default CourseCover;
