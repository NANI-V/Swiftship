import { Navigate } from "react-router-dom";
import { getRole } from "../utils/auth";

function ProtectedRoute({ children, roleRequired }) {

  const role = getRole();

  // ❌ Not logged in
  if (!role) {
    return <Navigate to="/login" />;
  }

  // ❌ Wrong role
  if (roleRequired && role !== roleRequired) {
    return <Navigate to="/track" />;
  }

  return children;
}

export default ProtectedRoute;