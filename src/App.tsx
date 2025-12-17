// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ModeProvider } from "./contexts/ModeContext";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import Login from "./pages/login";
import About from "./pages/about";
import Services from "./pages/services";
import Contact from "./pages/contact";
import Resident from "./pages/resident";
import Visitor from "./pages/visitor";
import Casual from "./pages/casual";
import ReportPage from "./pages/ReportPage";
import ReportsListPage from "./pages/ReportsListPage";
import ProfilePage from "./pages/profile";
import ReportActionPage from "./pages/ReportActionPage";
import ExplorePlaces from "./pages/ExplorePlaces";
import PrivateRoute from "./components/PrivateRoute";
import LoginRoute from "./components/LoginRoute";

function App() {
  return (
    <ModeProvider>
      <BrowserRouter>
        <div className="bg-[var(--bg-main)] text-[var(--text-primary)] min-h-screen">
          <Navbar />
          <div className="pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<LoginRoute><Login /></LoginRoute>} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/resident" element={<Resident />} />
              <Route path="/visitor" element={<Visitor />} />
              <Route path="/casual" element={<Casual />} />
              <Route path="/explore" element={<ExplorePlaces />} />
              <Route path="/report" element={<PrivateRoute><ReportPage /></PrivateRoute>} />
              <Route path="/reports" element={<PrivateRoute><ReportsListPage /></PrivateRoute>} />
              <Route path="/profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
              <Route path="/report-action/:id" element={<PrivateRoute><ReportActionPage /></PrivateRoute>} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </ModeProvider>
  );
}

export default App;
