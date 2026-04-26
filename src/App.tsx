import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Branches from "./pages/Branches.tsx";
import Gallery from "./pages/Gallery.tsx";
import Partners from "./pages/Partners.tsx";
import Recommendation from "./pages/Recommendation.tsx";

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/cabang" element={<Branches />} />
        <Route path="/galeri" element={<Gallery />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/rekomendasi" element={<Recommendation />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;
