export const getRole = () => {
  const token = localStorage.getItem("token");

  if (!token) return null;

  try {
    // Decode JWT payload
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role;
  } catch (err) {
    return null;
  }
};