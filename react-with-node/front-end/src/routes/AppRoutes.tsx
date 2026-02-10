import { Routes, Route } from "react-router-dom";
// import PublicRoute from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";
import LandingPage from "../pages/user/LandingPage";

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<LandingPage />} />
        {/* <Route path="/login" element={<Login />} /> */}
      </Route>

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        {/* <Route path="/dashboard" element={<Dashboard />} /> */}
      </Route>
    </Routes>
  );
}

export default AppRoutes;
