
export const login = (token) => {
  const expiresAt = Date.now() + 3600 * 1000; // expire dans 1h
  localStorage.setItem("token", token);
  localStorage.setItem("token_expiry", expiresAt.toString());
};
export const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  const expiry = parseInt(localStorage.getItem("token_expiry"), 10);
  if (!token || !expiry || Date.now() > expiry) {
    logout(); // nettoyage
    return false;
  }
  return true;
};
