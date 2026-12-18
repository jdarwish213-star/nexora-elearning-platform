import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import logo from "../../assets/images/logo.png";
import { courses as allCourses } from "../../constants/courses";
import { useLanguageStore } from "../../store/languageStore";

import {
  AUTH_CHANGE_EVENT,
  DATA_CHANGE_EVENT,
  getEnrolledCourseIds,
  getSavedCourseIds,
  notifyLoginSuccess,
  signOutAndClearUserData,
} from "../utils/nexoraStorage";

const SearchIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const SunIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const MoonIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
);

const UserIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="8" r="4" />
    <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
  </svg>
);

const MailIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const BriefcaseIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const SparklesIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
  </svg>
);

const CameraIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
    <circle cx="12" cy="13" r="3" />
  </svg>
);

const BookmarkIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-3.75L6 21V4.75Z" />
  </svg>
);

const LearningIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
  </svg>
);

const LogoutIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M10 17l5-5-5-5" />
    <path d="M15 12H3" />
    <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
  </svg>
);

const ArrowIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const MenuIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

const CloseIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/about", label: "About" },
 
];

const CONFETTI_COLORS = [
  "#0043FE",
  "#386BFF",
  "#A78BFA",
  "#F59E0B",
  "#EC4899",
  "#06B6D4",
  "#22C55E",
  "#FF7A59",
  "#8B5CF6",
  "#FFD166",
  "#00B8A9",
  "#F472B6",
];

const CONFETTI = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  drift: `${(i % 2 === 0 ? 1 : -1) * (45 + (i % 9) * 24)}px`,
  fall: `${180 + (i % 6) * 35}px`,
  delay: `${(i % 12) * 0.07}s`,
  duration: `${2.1 + (i % 5) * 0.25}s`,
}));

const readStoredUser = () => {
  try {
    const raw = localStorage.getItem("nexoraUser");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return {
      name: parsed.name || (parsed.email ? parsed.email.split("@")[0] : "Learner"),
      email: parsed.email || "",
      headline: parsed.headline || "",
      bio: parsed.bio || "",
      avatar: parsed.avatar || "",
    };
  } catch {
    return null;
  }
};

const Navbar = ({ className = "" }) => {
  const navigate = useNavigate();

  // Language store
  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);

  const desktopProfileRef = useRef(null);
  const mobileProfileRef = useRef(null);
  const avatarInputRef = useRef(null);

  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [loginOpen, setLoginOpen] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const [userProfile, setUserProfile] = useState(() => readStoredUser());
  const [loggedIn, setLoggedIn] = useState(() => Boolean(readStoredUser()));

  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: "",
    email: "",
    headline: "",
    bio: "",
    avatar: "",
  });
  const [profileSavedNotice, setProfileSavedNotice] = useState(false);

  const [savedCount, setSavedCount] = useState(() => getSavedCourseIds().length);
  const [enrolledCount, setEnrolledCount] = useState(
    () => getEnrolledCourseIds().length
  );

  const [profileOpen, setProfileOpen] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  const searchSuggestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    const matches = allCourses.filter((course) => {
      const title = (course.title || "").toLowerCase();
      const category = (course.category || "").toLowerCase();
      const provider = (course.provider || "").toLowerCase();
      const instructor = (course.instructor || "").toLowerCase();
      const description = (course.description || "").toLowerCase();

      return (
        title.includes(trimmed) ||
        category.includes(trimmed) ||
        provider.includes(trimmed) ||
        instructor.includes(trimmed) ||
        description.includes(trimmed)
      );
    });

    return matches
      .sort((a, b) => {
        const aStarts = (a.title || "").toLowerCase().startsWith(trimmed) ? 0 : 1;
        const bStarts = (b.title || "").toLowerCase().startsWith(trimmed) ? 0 : 1;
        return aStarts - bStarts;
      })
      .slice(0, 6);
  }, [query]);

  useEffect(() => {
    const syncUserAndCounts = () => {
      const current = readStoredUser();
      setUserProfile(current);
      setLoggedIn(Boolean(current));
      setSavedCount(getSavedCourseIds().length);
      setEnrolledCount(getEnrolledCourseIds().length);
      if (!current) {
        setProfileModalOpen(false);
      }
    };

    syncUserAndCounts();
    window.addEventListener(AUTH_CHANGE_EVENT, syncUserAndCounts);
    window.addEventListener(DATA_CHANGE_EVENT, syncUserAndCounts);

    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncUserAndCounts);
      window.removeEventListener(DATA_CHANGE_EVENT, syncUserAndCounts);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const toggleTheme = () => {
    setDark((prev) => !prev);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      const clickedInsideDesktop =
        desktopProfileRef.current?.contains(event.target);

      const clickedInsideMobile =
        mobileProfileRef.current?.contains(event.target);

      if (!clickedInsideDesktop && !clickedInsideMobile) {
        setProfileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
        setProfileModalOpen(false);
        setLogoutConfirmOpen(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!loginOpen && !profileModalOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        if (loginOpen) closeLogin();
        if (profileModalOpen) setProfileModalOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [loginOpen, profileModalOpen]);

  const openLogin = () => {
    setEmail("");
    setPassword("");
    setErrors({});
    setLoginSuccess(false);
    setLoginOpen(true);
    setProfileOpen(false);
  };

  const closeLogin = () => {
    setLoginOpen(false);
    setLoginSuccess(false);
    setErrors({});
  };

  const openProfileView = () => {
    const current = readStoredUser() || {
      name: "",
      email: "",
      headline: "",
      bio: "",
      avatar: "",
    };
    setProfileForm({
      name: current.name || "",
      email: current.email || "",
      headline: current.headline || "",
      bio: current.bio || "",
      avatar: current.avatar || "",
    });
    setProfileSavedNotice(false);
    setProfileOpen(false);
    setMobileMenu(false);
    setProfileModalOpen(true);
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setProfileForm((prev) => ({ ...prev, avatar: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleProfileSave = (event) => {
    event.preventDefault();
    const cleanedName =
      profileForm.name.trim() ||
      (profileForm.email ? profileForm.email.split("@")[0] : "Learner");
    const updatedUser = {
      name: cleanedName,
      email: profileForm.email.trim(),
      headline: profileForm.headline.trim(),
      bio: profileForm.bio.trim(),
      avatar: profileForm.avatar,
    };

    localStorage.setItem("nexoraUser", JSON.stringify(updatedUser));
    setUserProfile(updatedUser);
    setProfileSavedNotice(true);
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  };

  useEffect(() => {
    const handleLoginRequest = () => {
      if (!localStorage.getItem("nexoraUser")) {
        openLogin();
      }
    };

    window.addEventListener("nexora:open-login", handleLoginRequest);

    return () => {
      window.removeEventListener("nexora:open-login", handleLoginRequest);
    };
  }, []);

  useEffect(() => {
    if (!welcomeMessage) return;

    const timer = setTimeout(() => {
      setWelcomeMessage("");
    }, 2600);

    return () => clearTimeout(timer);
  }, [welcomeMessage]);

  const handleSearch = (event) => {
    event.preventDefault();

    const searchValue = query.trim();
    setSearchOpen(false);

    navigate(
      searchValue
        ? `/courses?search=${encodeURIComponent(searchValue)}`
        : "/courses"
    );

    setMobileMenu(false);
  };

  const handleSelectCourseSuggestion = (course) => {
    setQuery("");
    setSearchOpen(false);
    setMobileMenu(false);
    navigate(`/courses/${course.id}`);
  };

  const handleLogin = (event) => {
    event.preventDefault();

    const newErrors = {};

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailPattern.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    } else if (!/[A-Z]/.test(password)) {
      newErrors.password = "Add at least one uppercase letter.";
    } else if (!/[a-z]/.test(password)) {
      newErrors.password = "Add at least one lowercase letter.";
    } else if (!/[0-9]/.test(password)) {
      newErrors.password = "Add at least one number.";
    } else if (!/[^A-Za-z0-9]/.test(password)) {
      newErrors.password = "Add at least one special character.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const user = {
        email: email.trim(),
        name: email.trim().split("@")[0],
        headline: "",
        bio: "",
        avatar: "",
      };

      localStorage.setItem("nexoraUser", JSON.stringify(user));

      setUserProfile(user);
      setLoggedIn(true);
      setLoginOpen(false);
      setLoginSuccess(false);

      setWelcomeMessage(user.name);

      setEmail("");
      setPassword("");

      notifyLoginSuccess();
    }
  };

  const requestLogout = () => {
    setProfileOpen(false);
    setLogoutConfirmOpen(true);
  };

  const handleLogout = () => {
    setLogoutConfirmOpen(false);
    signOutAndClearUserData();

    setUserProfile(null);
    setLoggedIn(false);
    setSavedCount(0);
    setEnrolledCount(0);
    setProfileOpen(false);
    setProfileModalOpen(false);
    setWelcomeMessage("");
    setLoginSuccess(false);
    setLoginOpen(false);
    setMobileMenu(false);
    setEmail("");
    setPassword("");
    setErrors({});

    navigate("/");
  };

  const profileDropdown = (
    <div className="absolute right-0 top-full z-[100] mt-3 w-[275px] origin-top-right animate-[nx-dropdown_.2s_ease-out] overflow-hidden rounded-2xl border border-[#DCE7FF] bg-white shadow-[0_15px_45px_rgba(0,67,254,0.16)] dark:bg-[#0B0F19]">
      <div className="border-b border-[#E0E9FF] bg-gradient-to-r from-[#F5F8FF] to-white px-5 py-4 dark:from-[#111827] dark:to-[#0B0F19]">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-[#EAF1FF] text-[#0043FE]">
            {userProfile?.avatar ? (
              <img
                src={userProfile.avatar}
                alt={userProfile.name || "Profile"}
                className="h-full w-full object-cover"
              />
            ) : (
              <UserIcon className="h-6 w-6" />
            )}
          </div>

          <div className="min-w-0">
            <p className="truncate font-bold text-[#102A56]">
              {userProfile?.name || "Learner"}
            </p>

            <p className="mt-0.5 truncate text-xs text-[#64748B]">
              {userProfile?.email || "Welcome to Nexora"}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-1 p-2">
        <button
          type="button"
          onClick={openProfileView}
          className="group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-[#102A56] transition duration-200 hover:bg-[#EAF1FF] hover:text-[#0043FE]"
        >
          <UserIcon className="h-[19px] w-[19px] text-[#64748B] transition group-hover:text-[#0043FE]" />
          <span>Profile</span>
        </button>

        <Link
          to="/saved-courses"
          onClick={() => setProfileOpen(false)}
          className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-[#102A56] transition duration-200 hover:bg-[#EAF1FF] hover:text-[#0043FE]"
        >
          <span className="flex items-center gap-3">
            <BookmarkIcon className="h-[19px] w-[19px] text-[#64748B] transition group-hover:text-[#0043FE]" />
            <span>Saved Courses</span>
          </span>
          <span className="rounded-full bg-[#EAF1FF] px-2 py-0.5 text-xs font-bold text-[#0043FE]">
            {savedCount}
          </span>
        </Link>

        <Link
          to="/my-learning"
          onClick={() => setProfileOpen(false)}
          className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-[#102A56] transition duration-200 hover:bg-[#EAF1FF] hover:text-[#0043FE]"
        >
          <span className="flex items-center gap-3">
            <LearningIcon className="h-[19px] w-[19px] text-[#64748B] transition group-hover:text-[#0043FE]" />
            <span>My Learning</span>
          </span>
          <span className="rounded-full bg-[#EAF1FF] px-2 py-0.5 text-xs font-bold text-[#0043FE]">
            {enrolledCount}
          </span>
        </Link>
      </div>

      <div className="border-t border-[#E0E9FF] p-2">
        <button
          type="button"
          onClick={requestLogout}
          className="group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 transition duration-200 hover:bg-red-50 dark:hover:bg-red-950/30"
        >
          <LogoutIcon className="h-[19px] w-[19px] transition group-hover:-translate-x-1" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  const profileModal = (
    <div
      className="fixed inset-0 z-[210] flex items-center justify-center overflow-y-auto bg-[#102A56]/35 px-4 py-6 backdrop-blur-md"
      onClick={() => setProfileModalOpen(false)}
    >
      <div
        className="nx-login-card relative my-auto w-full max-w-lg overflow-hidden rounded-3xl border border-[#DCE7FF] bg-white p-6 shadow-2xl dark:bg-[#0B0F19] sm:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="nexora-profile-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setProfileModalOpen(false)}
          aria-label="Close profile"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-[#DCE7FF] bg-white text-[#64748B] transition hover:bg-[#EAF1FF] hover:text-[#0043FE] dark:bg-[#111827]"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        <div className="flex flex-col items-center border-b border-[#E0E9FF] pb-6 text-center">
          <div className="relative">
            <div className="grid h-24 w-24 place-items-center overflow-hidden rounded-full border-4 border-[#EAF1FF] bg-gradient-to-br from-[#EAF1FF] to-[#DCE7FF] text-[#0043FE] shadow-md">
              {profileForm.avatar ? (
                <img
                  src={profileForm.avatar}
                  alt={profileForm.name || "Profile avatar"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserIcon className="h-11 w-11" />
              )}
            </div>

            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              aria-label="Upload profile photo"
              className="absolute bottom-0 right-0 grid h-9 w-9 place-items-center rounded-full bg-[#0043FE] text-white shadow-lg transition hover:scale-105 hover:bg-[#102A56]"
            >
              <CameraIcon className="h-4 w-4" />
            </button>

            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </div>

          <h2
            id="nexora-profile-title"
            className="mt-4 text-2xl font-black text-[#102A56]"
          >
            {profileForm.name || "Your Profile"}
          </h2>

          <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#64748B]">
            <MailIcon className="h-4 w-4 text-[#0043FE]" />
            <span>{profileForm.email}</span>
          </p>

          <button
            type="button"
            onClick={() => avatarInputRef.current?.click()}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#EAF1FF] px-3.5 py-1.5 text-xs font-bold text-[#0043FE] transition hover:bg-[#DCE7FF]"
          >
            <CameraIcon className="h-3.5 w-3.5" />
            <span>{profileForm.avatar ? "Change photo" : "Add photo"}</span>
          </button>
        </div>

        <form onSubmit={handleProfileSave} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="profile-name"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A56]"
              >
                <UserIcon className="h-3.5 w-3.5 text-[#0043FE]" />
                <span>Full Name</span>
              </label>
              <input
                id="profile-name"
                type="text"
                value={profileForm.name}
                onChange={(event) => {
                  setProfileForm((prev) => ({ ...prev, name: event.target.value }));
                  setProfileSavedNotice(false);
                }}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-[#C9D9FF] bg-[#F8FAFF] px-3.5 py-2.5 text-sm text-[#102A56] outline-none transition focus:border-[#0043FE] focus:bg-white focus:ring-4 focus:ring-[#0043FE]/10 dark:bg-[#111827]"
              />
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A56]"
              >
                <MailIcon className="h-3.5 w-3.5 text-[#0043FE]" />
                <span>E-mail</span>
              </label>
              <input
                id="profile-email"
                type="email"
                value={profileForm.email}
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-[#DCE7FF] bg-[#F1F5F9] px-3.5 py-2.5 text-sm text-[#64748B] outline-none dark:bg-[#111827]/70"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="profile-headline"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A56]"
            >
              <BriefcaseIcon className="h-3.5 w-3.5 text-[#0043FE]" />
              <span>Role or Goal</span>
            </label>
            <input
              id="profile-headline"
              type="text"
              value={profileForm.headline}
              onChange={(event) => {
                setProfileForm((prev) => ({
                  ...prev,
                  headline: event.target.value,
                }));
                setProfileSavedNotice(false);
              }}
              placeholder="e.g. Frontend Developer or UI/UX Learner"
              className="w-full rounded-xl border border-[#C9D9FF] bg-[#F8FAFF] px-3.5 py-2.5 text-sm text-[#102A56] outline-none transition focus:border-[#0043FE] focus:bg-white focus:ring-4 focus:ring-[#0043FE]/10 dark:bg-[#111827]"
            />
          </div>

          <div>
            <label
              htmlFor="profile-bio"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102A56]"
            >
              <SparklesIcon className="h-3.5 w-3.5 text-[#0043FE]" />
              <span>About You</span>
            </label>
            <textarea
              id="profile-bio"
              rows={3}
              value={profileForm.bio}
              onChange={(event) => {
                setProfileForm((prev) => ({ ...prev, bio: event.target.value }));
                setProfileSavedNotice(false);
              }}
              placeholder="Add extra details about your learning journey..."
              className="w-full resize-none rounded-xl border border-[#C9D9FF] bg-[#F8FAFF] px-3.5 py-2.5 text-sm text-[#102A56] outline-none transition focus:border-[#0043FE] focus:bg-white focus:ring-4 focus:ring-[#0043FE]/10 dark:bg-[#111827]"
            />
          </div>

          {profileSavedNotice && (
            <div
              role="status"
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-700"
            >
              Profile details updated.
            </div>
          )}

          <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setProfileModalOpen(false)}
              className="rounded-xl border border-[#DCE7FF] px-5 py-2.5 text-sm font-bold text-[#102A56] transition hover:bg-[#F5F8FF] dark:hover:bg-[#111827]"
            >
              Close
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-[#0043FE] to-[#386BFF] px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-[#0043FE]/25 transition hover:opacity-95"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const iconBtn =
    "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#0043FE]/15 bg-white text-[#102A56] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0043FE]/50 hover:bg-[#EAF1FF] hover:text-[#0043FE] hover:shadow-md hover:shadow-[#0043FE]/10 active:scale-90 dark:bg-[#0B0F19]";

  const searchBox = () => {
    const showDropdown = searchOpen && query.trim().length > 0;

    return (
      <div
        className="relative w-full"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setSearchOpen(false);
          }
        }}
      >
        <form
          onSubmit={handleSearch}
          role="search"
          className="group flex items-center gap-2 rounded-full border border-[#102A56]/10 bg-white px-4 py-2 transition duration-300 hover:border-[#0043FE]/40 hover:shadow-md hover:shadow-[#0043FE]/10 focus-within:border-[#0043FE] focus-within:ring-4 focus-within:ring-[#0043FE]/10 dark:bg-[#0B0F19]"
        >
          <SearchIcon className="h-5 w-5 shrink-0 text-[#475569] transition group-hover:text-[#0043FE]" />

          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSearchOpen(true);
            }}
            onFocus={() => setSearchOpen(true)}
            placeholder="Search for courses..."
            aria-label="Search courses"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-sm text-[#102A56] placeholder:text-[#64748B] focus:outline-none"
          />
        </form>

        {showDropdown && (
          <div className="absolute inset-x-0 top-full z-[120] mt-2 overflow-hidden rounded-2xl border border-[#DCE7FF] bg-white p-1.5 shadow-[0_16px_40px_rgba(16,42,86,0.18)] dark:border-slate-800 dark:bg-[#0B0F19]">
            {searchSuggestions.length > 0 ? (
              <ul className="max-h-72 space-y-1 overflow-y-auto">
                {searchSuggestions.map((course) => (
                  <li key={course.id}>
                    <button
                      type="button"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => handleSelectCourseSuggestion(course)}
                      className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-[#EAF1FF] dark:hover:bg-[#111827]"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-bold text-[#102A56] dark:text-slate-100">
                          {course.title}
                        </span>
                        <span className="block truncate text-[11px] text-[#64748B]">
                          {course.category} · {course.provider}
                        </span>
                      </span>
                      <span className="shrink-0 text-xs font-bold text-[#0043FE]" aria-hidden="true">
                        →
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-3 py-2.5 text-xs text-[#64748B]">
                No matching courses found
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const loginModal = (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-[#102A56]/10 px-4 py-4 backdrop-blur-md"
      onClick={closeLogin}
    >
      <div
        className="nx-login-card relative my-auto w-full max-w-[390px] overflow-hidden rounded-[26px] border-[3px] border-[#0043FE] bg-gradient-to-b from-white to-[#F5F8FF] p-5 shadow-[0_0_0_4px_rgba(0,67,254,0.12),0_22px_65px_rgba(0,67,254,0.32),0_8px_0_rgba(0,67,254,0.12)] dark:from-[#0B0F19] dark:to-[#111827]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeLogin}
          aria-label="Close login"
          className="absolute right-3 top-3 z-20 grid h-8 w-8 place-items-center rounded-full border border-[#0043FE]/10 bg-white text-gray-400 shadow-sm transition hover:bg-[#EAF1FF] hover:text-[#0043FE] dark:bg-[#111827]"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        {loginSuccess ? (
          <div className="relative flex flex-col items-center py-4 text-center">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {CONFETTI.map((piece) => (
                <span
                  key={piece.id}
                  className="nx-confetti"
                  style={{
                    left: "50%",
                    backgroundColor: piece.color,
                    "--drift": piece.drift,
                    "--fall": piece.fall,
                    animationDelay: piece.delay,
                    animationDuration: piece.duration,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 mb-3 grid h-14 w-14 place-items-center rounded-full border border-[#0043FE]/15 bg-[#EAF1FF] text-[#0043FE] shadow-lg shadow-[#0043FE]/10">
              <svg
                className="h-7 w-7"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 12 4 4L19 6" />
              </svg>
            </div>

            <h2 className="relative z-10 text-xl font-extrabold text-[#102A56]">
              Welcome to Nexora!
            </h2>

            <p className="relative z-10 mt-2 max-w-[280px] text-sm leading-6 text-[#64748B]">
              You are now part of our learning community.
              <br />
              Your learning journey starts here!
            </p>

            <div className="relative z-10 mt-3 rounded-full border border-[#0043FE]/10 bg-[#EAF1FF] px-4 py-1.5 text-xs font-bold text-[#0043FE]">
              Learn. Grow. Succeed.
            </div>

            <button
              type="button"
              onClick={() => {
                setLoginSuccess(false);
                navigate("/courses");
              }}
              className="relative z-10 mt-4 w-full rounded-2xl bg-gradient-to-r from-[#0043FE] to-[#386BFF] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#0043FE]/25 transition duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95"
            >
              Explore Courses
              <ArrowIcon className="ml-2 inline h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setLoginSuccess(false)}
              className="relative z-10 mt-2 text-xs font-semibold text-[#64748B] transition hover:text-[#0043FE]"
            >
              Continue Browsing
            </button>
          </div>
        ) : (
          <>
            <div className="mb-4 text-center">
              <div className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-xl border border-[#0043FE]/10 bg-[#EAF1FF] text-[#0043FE] shadow-sm">
                <UserIcon className="h-5 w-5" />
              </div>

              <h2 className="text-[26px] font-black leading-tight tracking-tight text-[#102A56]">
                Sign In
              </h2>

              <p className="mt-0.5 text-xs text-[#64748B]">
                Welcome back! Continue learning with Nexora.
              </p>
            </div>

            <form
              onSubmit={handleLogin}
              noValidate
              className="space-y-3"
            >
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-1 block text-sm font-semibold text-[#102A56]"
                >
                  E-mail
                </label>

                <input
                  id="login-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setErrors((prev) => ({
                      ...prev,
                      email: "",
                    }));
                  }}
                  placeholder="Enter your e-mail"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#102A56] outline-none transition focus:ring-4 focus:ring-[#0043FE]/10 dark:bg-[#111827] ${
                    errors.email
                      ? "border-red-500"
                      : "border-[#C9D9FF] focus:border-[#0043FE]"
                  }`}
                />

                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="mb-1 block text-sm font-semibold text-[#102A56]"
                >
                  Password
                </label>

                <input
                  id="login-password"
                  name="password"
                  type="password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setErrors((prev) => ({
                      ...prev,
                      password: "",
                    }));
                  }}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  aria-invalid={Boolean(errors.password)}
                  className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#102A56] outline-none transition focus:ring-4 focus:ring-[#0043FE]/10 dark:bg-[#111827] ${
                    errors.password
                      ? "border-red-500"
                      : "border-[#C9D9FF] focus:border-[#0043FE]"
                  }`}
                />

                {errors.password && (
                  <p className="mt-1 text-xs leading-4 text-red-500">
                    {errors.password}
                  </p>
                )}
              </div>

              <div className="text-right">
                <Link
                  to="/forgot-password"
                  onClick={closeLogin}
                  className="text-xs font-semibold text-[#0043FE] transition hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-[#0043FE] to-[#386BFF] py-3 text-sm font-bold text-white shadow-lg shadow-[#0043FE]/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#0043FE]/30 active:scale-95"
              >
                Sign In
              </button>
            </form>

            <div className="mt-3 space-y-2">
              <button
                type="button"
                aria-label="Continue with Google"
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#DCE7FF] bg-white py-2.5 text-sm font-semibold text-[#102A56] shadow-sm transition hover:border-[#0043FE]/40 hover:bg-[#F5F8FF] hover:shadow-md active:scale-[0.98] dark:bg-[#111827]"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
                  <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
                </svg>
                Continue with Google
              </button>

              <button
                type="button"
                aria-label="Continue with GitHub"
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#DCE7FF] bg-white py-2.5 text-sm font-semibold text-[#102A56] shadow-sm transition hover:border-[#0043FE]/40 hover:bg-[#F5F8FF] hover:shadow-md active:scale-[0.98] dark:bg-[#111827]"
              >
                <svg className="h-5 w-5 text-[#181717] dark:text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                Continue with GitHub
              </button>

              <button
                type="button"
                aria-label="Continue with Apple"
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#DCE7FF] bg-white py-2.5 text-sm font-semibold text-[#102A56] shadow-sm transition hover:border-[#0043FE]/40 hover:bg-[#F5F8FF] hover:shadow-md active:scale-[0.98] dark:bg-[#111827]"
              >
                <svg className="h-5 w-5 text-black dark:text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16.37 12.3c.02 2.1 1.84 2.8 1.86 2.81-.02.05-.29 1.01-.96 2-.58.86-1.18 1.72-2.13 1.74-.93.02-1.23-.56-2.3-.56-1.06 0-1.4.54-2.28.58-.92.04-1.62-.93-2.2-1.79-1.2-1.74-2.12-4.91-.88-7.05.62-1.06 1.73-1.73 2.94-1.75.91-.02 1.77.62 2.3.62.52 0 1.54-.77 2.6-.66.45.02 1.72.18 2.54 1.38-.07.04-1.52.89-1.5 2.68ZM14.67 6.5c.48-.58.8-1.38.71-2.18-.69.03-1.53.46-2.03 1.04-.45.52-.84 1.34-.73 2.13.77.06 1.57-.4 2.05-.99Z" />
                </svg>
                Continue with Apple
              </button>
            </div>

            <p className="mt-3 text-center text-sm text-[#64748B]">
              Don't have an account?
              <Link
                to="/register"
                onClick={closeLogin}
                className="ml-1 font-bold text-[#0043FE] transition hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );


  const handleLanguageToggle = () => {
    const nextLanguage = language === "en" ? "ar" : "en";
    toggleLanguage();

    if (typeof window.doGTranslate === "function") {
      window.doGTranslate(`en|${nextLanguage}`);
    }
  };

  return (
    <>
      <style>{`
        .nx-login-card {
          animation: nx-modal-enter .35s cubic-bezier(.22,1,.36,1) both;
        }

        .nx-welcome-popup {
          animation: nx-modal-enter .35s cubic-bezier(.22,1,.36,1) both;
        }

        .nx-logout-alert {
          animation: nx-modal-enter .28s cubic-bezier(.22,1,.36,1) both;
        }

        @keyframes nx-modal-enter {
          from {
            opacity: 0;
            transform: translateY(18px) scale(.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes nx-dropdown {
          from {
            opacity: 0;
            transform: translateY(-8px) scale(.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes nx-confetti {
          0% {
            opacity: 0;
            transform: translate(0, 0) rotate(0deg) scale(.5);
          }
          12% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translate(var(--drift), var(--fall)) rotate(650deg) scale(1);
          }
        }

        .nx-confetti {
          position: absolute;
          top: 5%;
          width: 7px;
          height: 17px;
          border-radius: 3px;
          animation-name: nx-confetti;
          animation-timing-function: ease-out;
          animation-iteration-count: infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .nx-login-card,
          .nx-confetti {
            animation: none !important;
          }
        }
      `}</style>

      <header
        className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "bg-white/95 shadow-lg shadow-[#102A56]/5 backdrop-blur-xl dark:!bg-[#05070c]/95 dark:shadow-black/40"
            : "bg-white/90 backdrop-blur-xl dark:!bg-[#05070c]/90"
        } ${className}`}
      >
        <nav className="mx-0 flex w-full max-w-none items-center justify-between gap-4 border-b border-[#102A56]/10 px-5 py-3 transition-all duration-500 sm:px-8 lg:px-12">
          <Link to="/" className="group flex shrink-0 items-center">
            <img
              src={logo}
              alt="Nexora Logo"
              className="h-12 w-auto max-w-[190px] object-contain transition duration-300 group-hover:scale-105"
            />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end
                  className={({ isActive }) =>
                    `relative py-2 text-[15px] font-medium transition-colors duration-300 after:absolute after:-bottom-0.5 after:left-1/2 after:h-[3px] after:-translate-x-1/2 after:rounded-full after:bg-[#0043FE] after:transition-all after:duration-300 ${
                      isActive
                        ? "text-[#0043FE] after:w-full"
                        : "text-[#102A56] after:w-0 hover:text-[#0043FE] hover:after:w-full"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <div className="w-56 xl:w-72">{searchBox()}</div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              className={iconBtn}
            >
              {dark ? (
                <MoonIcon className="h-5 w-5" />
              ) : (
                <SunIcon className="h-5 w-5" />
              )}
            </button>

           {/* Language toggle - Desktop */}
            <button
              type="button"
              translate="no"
              onClick={handleLanguageToggle}
              aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"}
              className={`${iconBtn} notranslate text-sm font-bold`}
            >
              {language === "en" ? "AR" : "EN"}
            </button>

            <div ref={desktopProfileRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  if (loggedIn) {
                    setProfileOpen((prev) => !prev);
                  } else {
                    openLogin();
                  }
                }}
                aria-label="Profile"
                aria-expanded={profileOpen}
                className={`${iconBtn} overflow-hidden ${
                  profileOpen
                    ? "border-[#0043FE] bg-[#EAF1FF] text-[#0043FE]"
                    : ""
                }`}
              >
                {loggedIn && userProfile?.avatar ? (
                  <img
                    src={userProfile.avatar}
                    alt={userProfile.name || "Profile"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserIcon className="h-5 w-5" />
                )}
              </button>

              {loggedIn && profileOpen && profileDropdown}
            </div>

            <Link
              to="/courses"
              className="group inline-flex items-center gap-2 rounded-full bg-[#102A56] px-5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#0043FE] hover:shadow-lg hover:shadow-[#0043FE]/30 active:scale-95 dark:bg-[#0043FE] dark:hover:bg-[#386BFF]"
            >
              Get Started
              <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              className={iconBtn}
            >
              {dark ? (
                <MoonIcon className="h-5 w-5" />
              ) : (
                <SunIcon className="h-5 w-5" />
              )}
            </button>

            {/* Language toggle - Mobile */}
           {/* Language toggle - Mobile */}
            <button
              type="button"
              translate="no"
              onClick={handleLanguageToggle}
              aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"}
              className={`${iconBtn} notranslate text-sm font-bold`}
            >
              {language === "en" ? "AR" : "EN"}
            </button>

            <div ref={mobileProfileRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  if (loggedIn) {
                    setProfileOpen((prev) => !prev);
                  } else {
                    openLogin();
                  }
                }}
                aria-label="Profile"
                aria-expanded={profileOpen}
                className={`${iconBtn} overflow-hidden ${
                  profileOpen
                    ? "border-[#0043FE] bg-[#EAF1FF] text-[#0043FE]"
                    : ""
                }`}
              >
                {loggedIn && userProfile?.avatar ? (
                  <img
                    src={userProfile.avatar}
                    alt={userProfile.name || "Profile"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserIcon className="h-5 w-5" />
                )}
              </button>

              {loggedIn && profileOpen && profileDropdown}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenu((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenu}
              className={iconBtn}
            >
              {mobileMenu ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>

        {mobileMenu && (
          <div className="border-b border-[#102A56]/10 bg-white px-5 py-4 dark:!bg-[#05070c] lg:hidden">
            <div className="mb-4">{searchBox()}</div>

            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end
                    onClick={() => setMobileMenu(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                        isActive
                          ? "bg-[#EAF1FF] text-[#0043FE]"
                          : "text-[#102A56] hover:bg-[#F5F8FF] dark:hover:bg-[#111827]"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-col gap-2 border-t border-[#102A56]/10 pt-4">
              {loggedIn ? (
                <>
                  <button
                    type="button"
                    onClick={openProfileView}
                    className="w-full rounded-xl bg-[#EAF1FF] px-4 py-2.5 text-sm font-bold text-[#0043FE] transition hover:bg-[#DCE7FF]"
                  >
                    Profile
                  </button>
                  <Link
                    to="/saved-courses"
                    onClick={() => setMobileMenu(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold text-[#102A56] transition hover:bg-[#F5F8FF] dark:hover:bg-[#111827]"
                  >
                    <span>Saved Courses</span>
                    <span className="rounded-full bg-[#EAF1FF] px-2 py-0.5 text-xs font-bold text-[#0043FE]">
                      {savedCount}
                    </span>
                  </Link>
                  <Link
                    to="/my-learning"
                    onClick={() => setMobileMenu(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold text-[#102A56] transition hover:bg-[#F5F8FF] dark:hover:bg-[#111827]"
                  >
                    <span>My Learning</span>
                    <span className="rounded-full bg-[#EAF1FF] px-2 py-0.5 text-xs font-bold text-[#0043FE]">
                      {enrolledCount}
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={requestLogout}
                    className="w-full rounded-xl bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-100 dark:bg-red-950/30 dark:text-red-400"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenu(false);
                    openLogin();
                  }}
                  className="w-full rounded-xl bg-[#0043FE] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#102A56]"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {welcomeMessage && (
        <div className="pointer-events-none fixed inset-0 z-[260] flex items-center justify-center px-4">
          <div
            role="status"
            aria-live="polite"
            className="nx-welcome-popup pointer-events-auto relative w-full max-w-[390px] overflow-hidden rounded-[28px] border border-[#DCE7FF] bg-white px-7 py-8 text-center shadow-[0_24px_80px_rgba(16,42,86,0.22)]"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#EAF1FF]" />
            <div className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-[#F0F4FF]" />

            <div className="relative mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#0043FE] to-[#386BFF] text-white shadow-lg shadow-[#0043FE]/25">
              <SparklesIcon className="h-8 w-8" />
              <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-[#FFD166] text-[#102A56]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
            </div>

            <p className="relative text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#0043FE]">
              Nexora Community
            </p>
            <h2 className="relative mt-2 text-2xl font-black tracking-tight text-[#102A56]">
              Welcome, {welcomeMessage}!
            </h2>
            <p className="relative mx-auto mt-2 max-w-[290px] text-sm leading-6 text-[#64748B]">
              We’re so glad you’re here. Your next learning adventure starts now.
            </p>
            <div className="relative mt-5 inline-flex items-center gap-2 rounded-full border border-[#DCE7FF] bg-[#F5F8FF] px-4 py-2 text-xs font-bold text-[#0043FE]">
              <SparklesIcon className="h-4 w-4" />
              Learn. Grow. Succeed.
            </div>
          </div>
        </div>
      )}

      {logoutConfirmOpen && (
        <div className="fixed inset-x-0 top-24 z-[280] flex justify-center px-4">
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="nexora-logout-title"
            aria-describedby="nexora-logout-description"
            className="nx-logout-alert w-full max-w-[470px] rounded-2xl border border-[#DCE7FF] bg-white p-5 shadow-[0_18px_60px_rgba(16,42,86,0.2)] sm:p-6"
          >
            <div className="flex items-start gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#FFF4E5] text-[#D97706]">
                <LogoutIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 id="nexora-logout-title" className="text-base font-extrabold text-[#102A56]">
                  Sign out of Nexora?
                </h2>
                <p id="nexora-logout-description" className="mt-1 text-sm leading-5 text-[#64748B]">
                  Are you sure you want to sign out of your account?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLogoutConfirmOpen(false)}
                aria-label="Close sign out confirmation"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#64748B] transition hover:bg-[#F1F5F9] hover:text-[#102A56]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setLogoutConfirmOpen(false)}
                className="rounded-xl border border-[#DCE7FF] px-5 py-2.5 text-sm font-bold text-[#102A56] transition hover:bg-[#F5F8FF]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl bg-gradient-to-r from-[#0043FE] to-[#386BFF] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#0043FE]/20 transition hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {loggedIn && profileModalOpen && profileModal}
      {loginOpen && loginModal}
    </>
  );
};

export default Navbar;