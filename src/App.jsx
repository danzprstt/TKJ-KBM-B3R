import { lazy } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import { useAuth } from "./store/AuthContext.jsx";

// Tiap halaman dimuat saat dibutuhkan, sehingga Three.js hanya diunduh di beranda.
const Home = lazy(() => import("./pages/Home.jsx"));
const Subjects = lazy(() => import("./pages/Subjects.jsx"));
const SubjectDetail = lazy(() => import("./pages/SubjectDetail.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Admin = lazy(() => import("./pages/Admin.jsx"));
const AdminEditor = lazy(() => import("./pages/AdminEditor.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function RequireAdmin() {
  const { isAdmin } = useAuth();
  return isAdmin ? <Outlet /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="mapel" element={<Subjects />} />
        <Route path="mapel/:id" element={<SubjectDetail />} />
        <Route path="login" element={<Login />} />
        <Route element={<RequireAdmin />}>
          <Route path="admin" element={<Admin />} />
          <Route path="admin/baru" element={<AdminEditor />} />
          <Route path="admin/:id/edit" element={<AdminEditor />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
