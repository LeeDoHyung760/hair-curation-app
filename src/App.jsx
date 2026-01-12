import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import SideBar from "./components/SideBar";
import Home from "./pages/Home";
import Info from "./pages/Info";
import Search from "./pages/Search";
import Recommend from "./pages/Recommend";

function App() {
  const [hairType, setHairType] = useState(null);

  return (
    <BrowserRouter>
      <SideBar onSelect={setHairType} />

      <main style={{ marginLeft: "240px", padding: "40px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/style" element={<Info hairType={hairType} />} />
          <Route path="/search" element={<Search />} />
          <Route path="/recommend" element={<Recommend />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;