export const USER_KEY = "nexoraUser";
export const SAVED_KEY = "nexoraSavedCourses";
export const ENROLLED_KEY = "nexoraEnrolledCourses";
export const PENDING_ACTION_KEY = "nexoraPendingAction";

export const AUTH_CHANGE_EVENT = "nexora:auth-changed";
export const DATA_CHANGE_EVENT = "nexora:data-updated";
export const OPEN_LOGIN_EVENT = "nexora:open-login";

const readJsonArray = (key) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const getCurrentUser = () => {
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return { name: raw };
    }
  } catch {
    return null;
  }
};

export const setPendingAction = (action) => {
  try {
    window.sessionStorage.setItem(PENDING_ACTION_KEY, JSON.stringify(action));
  } catch {
    return;
  }
};

export const consumePendingAction = () => {
  try {
    const raw = window.sessionStorage.getItem(PENDING_ACTION_KEY);
    if (!raw) return null;
    window.sessionStorage.removeItem(PENDING_ACTION_KEY);
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const requestLogin = (pendingAction = null) => {
  if (pendingAction) {
    setPendingAction(pendingAction);
  }
  window.dispatchEvent(
    new CustomEvent(OPEN_LOGIN_EVENT, { detail: pendingAction })
  );
};

export const getSavedCourseIds = () => {
  if (!getCurrentUser()) return [];
  return readJsonArray(SAVED_KEY);
};

export const toggleSavedCourse = (courseId) => {
  if (!getCurrentUser()) {
    return { requiresLogin: true, savedIds: [], isSaved: false };
  }

  const current = readJsonArray(SAVED_KEY);
  const exists = current.includes(courseId);
  const updated = exists
    ? current.filter((id) => id !== courseId)
    : [...new Set([...current, courseId])];

  window.localStorage.setItem(SAVED_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event(DATA_CHANGE_EVENT));

  return {
    requiresLogin: false,
    savedIds: updated,
    isSaved: !exists,
  };
};

export const getEnrolledCourseIds = () => {
  if (!getCurrentUser()) return [];
  return readJsonArray(ENROLLED_KEY);
};

export const enrollInCourse = (courseId) => {
  if (!getCurrentUser()) {
    return { requiresLogin: true, enrolledIds: [], alreadyEnrolled: false };
  }

  const current = readJsonArray(ENROLLED_KEY);
  if (current.includes(courseId)) {
    return { requiresLogin: false, enrolledIds: current, alreadyEnrolled: true };
  }

  const updated = [...new Set([...current, courseId])];
  window.localStorage.setItem(ENROLLED_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event(DATA_CHANGE_EVENT));

  return {
    requiresLogin: false,
    enrolledIds: updated,
    alreadyEnrolled: false,
  };
};

export const signOutAndClearUserData = () => {
  window.localStorage.removeItem(USER_KEY);
  window.localStorage.removeItem(SAVED_KEY);
  window.localStorage.removeItem(ENROLLED_KEY);
  window.sessionStorage.removeItem(PENDING_ACTION_KEY);

  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  window.dispatchEvent(new Event(DATA_CHANGE_EVENT));
};

export const notifyLoginSuccess = () => {
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  window.dispatchEvent(new Event(DATA_CHANGE_EVENT));
};