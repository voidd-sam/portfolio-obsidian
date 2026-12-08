import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "react-activity-calendar/tooltips.css";
import App from "./App.tsx";
import { ThemeProvider } from "./providers/theme-provider.tsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "./components/Navbar.tsx";
import ScrollToTop from "./components/helpers/ScrollToTop.tsx";
import Footer from "./components/Footer.tsx";
import ObsidianBackground from "./components/ObsidianBackground.tsx";
import SmoothScroll from "./components/helpers/SmoothScroll.tsx";

// Home page loads right away. Every other page is downloaded only when someone opens it.
const Blog = lazy(() => import("./pages/Blog.tsx"));
const Projects = lazy(() => import("./pages/Projects.tsx"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));
const BlogDetail = lazy(() => import("./pages/BlogDetail.tsx"));
const OpenSource = lazy(() => import("./pages/OpenSource.tsx"));
const OpenSourceDetail = lazy(() => import("./pages/OpenSourceDetail.tsx"));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <TooltipProvider delayDuration={200}>
        <SmoothScroll>
          <BrowserRouter>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen text-foreground">
              <ObsidianBackground />
              <Navbar />
              <div className="flex-1">
                <Suspense fallback={null}>
                  <Routes>
                    <Route path="/" element={<App />} />
                    <Route path="/blogs" element={<Blog />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/projects/:slug" element={<ProjectDetail />} />
                    <Route path="/opensource" element={<OpenSource />} />
                    <Route
                      path="/opensource/:slug"
                      element={<OpenSourceDetail />}
                    />
                    <Route path="/blogs/:slug" element={<BlogDetail />} />
                    <Route path="/contact" element={<Contact />} />
                  </Routes>
                </Suspense>
              </div>
              <Footer />
            </div>
          </BrowserRouter>
        </SmoothScroll>
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>,
);
