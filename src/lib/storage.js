const LEGACY_PREFIX = "reshto-";
const APP_PREFIX = "biteon-";

const getLegacyKey = (key) =>
  key.startsWith(APP_PREFIX)
    ? `${LEGACY_PREFIX}${key.slice(APP_PREFIX.length)}`
    : null;

const removeLegacyKey = (legacyKey) => {
  try {
    localStorage.removeItem(legacyKey);
  } catch (error) {
    console.warn(`Could not remove legacy storage key "${legacyKey}".`, error);
  }
};

export const readAppStorageItem = (key) => {
  const legacyKey = getLegacyKey(key);
  const currentValue = localStorage.getItem(key);

  if (!legacyKey) return currentValue;

  if (currentValue !== null) {
    if (localStorage.getItem(legacyKey) !== null) {
      removeLegacyKey(legacyKey);
    }
    return currentValue;
  }

  const legacyValue = localStorage.getItem(legacyKey);
  if (legacyValue === null) return null;

  try {
    localStorage.setItem(key, legacyValue);
    localStorage.removeItem(legacyKey);
  } catch (error) {
    console.warn(
      `Could not migrate legacy storage key "${legacyKey}" to "${key}".`,
      error,
    );
  }

  return legacyValue;
};

export const removeAppStorageItem = (key) => {
  localStorage.removeItem(key);
  const legacyKey = getLegacyKey(key);
  if (legacyKey) localStorage.removeItem(legacyKey);
};
