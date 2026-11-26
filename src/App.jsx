import { Routes, Route } from "react-router-dom";
import "./styles/app.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Classes from "./pages/Classes";
import Instructors from "./pages/Instructors";
import Join from "./pages/Join";

export default function App() {
  return <><Navbar /><main>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/classes" element={<Classes />} />
      <Route path="/instructors" element={<Instructors />} />
      <Route path="/join" element={<Join />} />
      <Route path="*" element={<Home />} />
    </Routes>
  </main><Footer /></>;
}