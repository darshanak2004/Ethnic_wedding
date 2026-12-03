import { Suspense, lazy, useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { getContent, cachedContent } from "./api";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Packages = lazy(() => import("./pages/Packages"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Experience = lazy(() => import("./pages/Experience"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const Admin = lazy(() => import("./pages/Admin"));

export default function App() {
  // Show the site immediately (last saved content or the built-in starter photos),
  // then swap in the live content. A sleeping free server never leaves visitors on a blank page.
  const [content, setContent] = useState(cachedContent);
  const [live] = useState(true);
  useEffect(() => { getContent().then((c) => { if (c) setContent(c); }); }, []);
  return (
    <Suspense fallback={<div className="boot"><img src="/assets/mono-cream.png" alt="Ethnic Weddings" /></div>}>
      <Routes>
        <Route path="/" element={<Home content={content} />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/portfolio" element={<Portfolio content={content} />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<Admin content={content} setContent={setContent} live={live} />} />
        <Route path="*" element={<Home content={content} />} />
      </Routes>
    </Suspense>
  );
}
