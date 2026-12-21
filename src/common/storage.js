// localStorage can throw SecurityError (blocked cookies, private mode,
// storage policy) — an unguarded call crashes the app above ErrorBoundary.
// These wrappers degrade to "no persistence" instead.
export const readStorage = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Persistence unavailable — session state still works.
  }
};
