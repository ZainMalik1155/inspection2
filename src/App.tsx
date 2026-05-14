import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Index } from "./routes/index";
import { AboutPage } from "./routes/about";
import { BlogPage } from "./routes/blog";
import { PostPage } from "./routes/blog.$slug";
import { CalculatorPage } from "./routes/calculator";
import { ContactPage } from "./routes/contact";
import { Dashboard } from "./routes/dashboard";
import { FaqPage } from "./routes/faq";
import { PricingPage } from "./routes/pricing";
import { ServicesPage } from "./routes/services";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/calculator" element={<CalculatorPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<PostPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}