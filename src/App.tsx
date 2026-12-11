import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense } from "react";
import Index from "./pages/Index";

const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ServicePage = lazy(() => import("./pages/ServicePage"));
const SpecialPage = lazy(() => import("./pages/SpecialPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const BookPage = lazy(() => import("./pages/BookPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();
const Loading = () => <div className="flex min-h-[50vh] items-center justify-center" role="status"><span className="sr-only">Loading page</span><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>;

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster /><Sonner />
      <BrowserRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/tires" element={<ServicePage slug="tires" />} />
            <Route path="/truck-tires" element={<ServicePage slug="truck-tires" />} />
            <Route path="/services/suspension" element={<ServicePage slug="suspension" />} />
            <Route path="/services/wheel-alignment" element={<ServicePage slug="wheel-alignment" />} />
            <Route path="/services/brakes" element={<ServicePage slug="brakes" />} />
            <Route path="/services/tire-repair" element={<ServicePage slug="tire-repair" />} />
            <Route path="/services/auto-repair" element={<ServicePage slug="auto-repair" />} />
            <Route path="/fleet" element={<SpecialPage kind="fleet" />} />
            <Route path="/roadside-assistance" element={<SpecialPage kind="roadside" />} />
            <Route path="/membership" element={<SpecialPage kind="membership" />} />
            <Route path="/about" element={<SpecialPage kind="about" />} />
            <Route path="/reviews" element={<SpecialPage kind="reviews" />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/book" element={<BookPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
