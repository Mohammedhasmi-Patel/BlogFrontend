export const getItem = (key: string): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(key);
};

export const setItem = (key: string, value: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, value);
};

export const removeItem = (key: string): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(key);
};

export const clearStorage = (): void => {
  if (typeof window === "undefined") return;
  localStorage.clear();
};

export const getToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
};

export const setToken = (token: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem("token", token);
};

export const removeToken = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("token");
};

export const storage = {
  get: getItem,
  set: setItem,
  remove: removeItem,
  clear: clearStorage,
  getItem,
  setItem,
  removeItem,
  clearStorage,
  getToken,
  setToken,
  removeToken,
};

export default storage;
