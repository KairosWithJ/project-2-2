import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import ShowPage from "../components/ShowPage";
import Landing from "../components/Landing";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Landing />
            </>
          }
        />
        <Route path="/show/:id" element={<ShowPage />} />
      </Routes>
    </BrowserRouter>
  );
}
