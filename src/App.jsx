import "./App.css";
import { Footer, Navbar } from "./components/Molcules";
import {
  Contact,
  Home,
  AboutUs,
  Blogs,
  Testimonials,
  HiringDetails,
  Projects,
  FindJob,
  PrivacyPolicy,
} from "./pages";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <div className="font-sans h-auto body max-w-[1800px] mx-auto">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:slug" element={<HiringDetails />} />
        <Route path="/events" element={<HiringDetails />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/findjob" element={<FindJob />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
