import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import AssetsPage from "./pages/AssetsPage";
import AboutPage from "./pages/AboutPage";
import "./App.css";

export default function App() {
  return (
    <div>
      <Navbar />
      <div style={{ padding: "16px" }}>
        <Routes>
          <Route path="/" element={<Navigate to="/assets" replace />} />
          <Route path="/assets" element={<AssetsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<div>Page not found</div>} />
        </Routes>
      </div>
    </div>
  );
}
