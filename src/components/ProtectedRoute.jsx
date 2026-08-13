import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";
import Loader from "./Loader.jsx";

/**
 * Wrap any route that requires login:
 *   <Route element={<ProtectedRoute />}> ... </Route>
 * Redirects to /login if there's no logged-in user.
 */
function ProtectedRoute({ children }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <Loader label="Checking your session..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
