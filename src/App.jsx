
import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import GoogleTranslate from "./components/Layout/GoogleTranslate";
import About from "./pages/About";
import CourseDetails from "./pages/CourseDetails";
import Courses from "./pages/Courses";
import Home from "./pages/Home";
import MyLearning from "./pages/MyLearning";
import NotFound from "./pages/NotFound";
import SavedCourses from "./pages/SavedCourses";
import ScrollToTopButton from "./components/Layout/ScrollToTopButton";

import { useLanguageStore } from "./store/languageStore";

function App() {
  const language = useLanguageStore((state) => state.language);

  useEffect(() => {
    document.documentElement.lang = language;

    document.documentElement.dir =
      language === "ar" ? "rtl" : "ltr";
  }, [language]);

  return (
    <>
        <GoogleTranslate />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:courseId" element={<CourseDetails />} />
        <Route path="/saved-courses" element={<SavedCourses />} />
        <Route path="/my-learning" element={<MyLearning />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <ScrollToTopButton />
    </>
  );
}

export default App;
