import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Celebrate from "./pages/Celebrate";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/celebrate" element={<Celebrate />} />
    </Routes>
  );
}