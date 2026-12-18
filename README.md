# Nexora — E-Learning Platform

**Nexora** is an interactive web learning platform built with **React**, **Vite**, **Tailwind CSS**, **React Router DOM**, and **Zustand**, designed for browsing courses, viewing course details, managing saved and enrolled courses, and switching theme and language preferences.

---

## ✨ Key Features & Implemented Work

### 1. Navigation Bar & Instant Course Search (`Navbar.jsx`)
- **Live Search Dropdown:** Typing a letter or keyword (such as `programming`, `design`, course title, category, provider, or instructor) displays matching course suggestions directly below the navbar search input.
- **Instant Course Navigation:** Selecting a suggested course navigates directly to its details page (`/courses/:id`), while submitting the form with `Enter` navigates to `/courses?search=...`.
- **Theme & Language Controls:** Includes light/dark mode toggling persisted in `localStorage` and language toggling via `useLanguageStore` (`languageStore.js`) with `GoogleTranslate.jsx` support.
- **User Session & Profile:** Supports sign-in, profile editing (name, role/goal, bio, and avatar image), saved/enrolled course counters, and sign-out confirmation backed by `nexoraStorage.js`.

### 2. Course Catalog & Filtering (`Courses.jsx` & `components/courses/`)
- **Category & Price Filtering:** Filter courses by category (`CategoryFilter.jsx`) and price (`All`, `Free`, `Paid`).
- **Sorting (`SortOptions.jsx`):** Sort by recommended, rating (high to low / low to high), or price (low to high / high to low).
- **Autocomplete Search Bar (`SearchBar.jsx`):** Renders course suggestions in a portal dropdown with keyboard (`Escape`) support.
- **Course Cards & Cover (`CourseCard.jsx`, `CourseCover.jsx`):** Displays course cover imagery, category, level, duration, rating, review count, provider details, price, and bookmarking (`EnrollAuthModal.jsx` when login is required).
- **Empty State (`EmptyState.jsx`):** Provides a reset action when no courses match the active search or filters.

### 3. Home Page & Interactive CTA (`Home.jsx` & `components/home/`)
- Built around home sections including `Hero.jsx`, `Categories.jsx`, `FeaturedCourses.jsx`, `WhyNexora.jsx`, and `CTA.jsx`, along with `ScrollToTopButton.jsx` and `Footer.jsx`.
- **CTA Card:** Features a skewed interactive card that straightens and expands on hover/focus to show course access, completion certificate, and flexible device learning perks, while keeping content accessible on mobile.

### 4. Dynamic Routing & Pages (`pages/`)
- Uses `react-router-dom` across pages including `Home.jsx`, `Courses.jsx`, `CourseDetails.jsx`, `About.jsx`, `SavedCourses.jsx`, `MyLearning.jsx`, and `NotFound.jsx`.
- Uses `useParams` on dynamic course detail routes (`/courses/:id` in `CourseDetails.jsx`) to read the selected course parameter and load its corresponding course data from `constants/courses.js`.

---

## 📁 Project Structure

```text
Nexora/
├── public/
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── courses/
│   │   │   ├── CategoryFilter.jsx
│   │   │   ├── CourseCard.jsx
│   │   │   ├── CourseCover.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── EnrollAuthModal.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   └── SortOptions.jsx
│   │   ├── home/
│   │   │   ├── Categories.jsx
│   │   │   ├── CTA.jsx
│   │   │   ├── FeaturedCourses.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── WhyNexora.jsx
│   │   └── Layout/
│   │       ├── Footer.jsx
│   │       ├── GoogleTranslate.jsx
│   │       ├── Navbar.jsx
│   │       └── ScrollToTopButton.jsx
│   ├── constants/
│   │   └── courses.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── CourseDetails.jsx
│   │   ├── Courses.jsx
│   │   ├── Home.jsx
│   │   ├── MyLearning.jsx
│   │   ├── NotFound.jsx
│   │   └── SavedCourses.jsx
│   ├── store/
│   │   └── languageStore.js
│   ├── utils/
│   │   └── nexoraStorage.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## 🛠️ Tech Stack

- **React** & **Vite**
- **React Router DOM** (`react-router-dom`, including `useParams`, `useNavigate`, `useSearchParams`, `Link`, `NavLink`)
- **Zustand** (`src/store/languageStore.js`)
- **Tailwind CSS**
- **Browser `localStorage` & Custom Storage Events** (`src/utils/nexoraStorage.js`)

---

## 🚀 Running the Project

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```