import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Travel from "./pages/Travel";
import Cafe from "./pages/Cafe";
import Shop from "./pages/Shop";
import Klinik from "./pages/Klinik";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/travel" element={<Travel />} />
        <Route path="/cafe" element={<Cafe />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/klinik" element={<Klinik />} />
      </Routes>
    </BrowserRouter>
  );
}
