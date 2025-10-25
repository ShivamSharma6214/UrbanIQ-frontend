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

function App() {
  return (
    <ModeProvider>
      <BrowserRouter>
        <Navbar />
        <div className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/resident" element={<Resident />} />
            <Route path="/visitor" element={<Visitor />} />
            <Route path="/casual" element={<Casual />} />
          </Routes>
        </div>
      </BrowserRouter>
    </ModeProvider>
  );
}

export default App;
