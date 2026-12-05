import { Navigate } from "react-router";
import { useAuth } from "./useAuth";

function GuestRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  // Wait until authentication initialization finishes.
  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-indigo-600 font-medium">
          Checking authentication...
        </p>
      </div>
    );
  }

  // Redirect authenticated users to their account.
  if (isAuthenticated) {
    return <Navigate to="/account" replace />;
  }

  return children;
}

export default GuestRoute;
