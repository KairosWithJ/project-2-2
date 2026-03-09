import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import CharacterPage from "../components/CharacterPage";
import Landing from "../components/Landing";
import VehiclePage from "../components/VehiclePage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/character/:id" element={<CharacterPage />} />
        <Route path="/vehicle/:id" element={<VehiclePage />} />
      </Routes>
    </BrowserRouter>
  );
}
