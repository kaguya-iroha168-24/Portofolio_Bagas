import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { Preloader } from "@/components/layout/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HomePage } from "@/pages/HomePage";
import { ProjectDetailPage } from "@/pages/ProjectDetailPage";
import { CategoryShowcasePage } from "@/pages/CategoryShowcasePage";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[95] focus:rounded-full focus:bg-[#2C67ED] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Lewati ke konten utama
        </a>

        <Preloader />
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:slug" element={<ProjectDetailPage />} />
          <Route path="/portfolio/:category" element={<CategoryShowcasePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

        <Footer />

        <Toaster
          position="bottom-right"
          theme="dark"
          richColors
          toastOptions={{
            style: {
              zIndex: 90,
            },
          }}
        />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
