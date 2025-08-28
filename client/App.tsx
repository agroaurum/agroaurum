import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Index from "./pages/Index";
import About from "./pages/About";
import Products from "./pages/Products";
import Services from "./pages/Services";
import Sustainability from "./pages/Sustainability";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public routes with layout */}
            <Route path="/" element={
              <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1">
                  <Index />
                </main>
                <ContactForm />
                <Footer />
              </div>
            } />
            <Route path="/about" element={
              <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1">
                  <About />
                </main>
                <ContactForm />
                <Footer />
              </div>
            } />
            <Route path="/products" element={
              <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1">
                  <Products />
                </main>
                <ContactForm />
                <Footer />
              </div>
            } />
            <Route path="/services" element={
              <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1">
                  <Services />
                </main>
                <ContactForm />
                <Footer />
              </div>
            } />
            <Route path="/sustainability" element={
              <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1">
                  <Sustainability />
                </main>
                <ContactForm />
                <Footer />
              </div>
            } />
            <Route path="/contact" element={
              <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1">
                  <Contact />
                </main>
                <ContactForm />
                <Footer />
              </div>
            } />

            {/* Admin routes without public layout */}
            <Route path="/admin" element={<Admin />} />
            <Route path="/login" element={<Login />} />

            {/* 404 route */}
            <Route path="*" element={
              <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1">
                  <NotFound />
                </main>
                <ContactForm />
                <Footer />
              </div>
            } />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
