import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Toaster } from "./components/ui/sonner";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { VisionMission } from "./pages/VisionMission";
import { Management } from "./pages/Management";
import { Academics } from "./pages/Academics";
import { Admissions } from "./pages/Admissions";
import { Facilities } from "./pages/Facilities";
import { Activities } from "./pages/Activities";
import { Gallery } from "./pages/Gallery";
import { News } from "./pages/News";
import { Career } from "./pages/Career";
import { Contact } from "./pages/Contact";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/vision-mission" element={<VisionMission />} />
          <Route path="/management" element={<Management />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/news" element={<News />} />
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
