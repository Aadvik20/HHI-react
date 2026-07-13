import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Ncvet from "./pages/Ncvet";
import About from "./pages/AboutPage";
import Contact from "./pages/Contact";
import PresidentMessage from "./pages/PresidentMessage";
import TrainingMethodology from "./pages/TrainingMethodology";
import Quality from "./pages/Quality";
import ComingSoon from "./pages/ComingSoon";
import NewsPage from "./pages/NewsPage";
import GalleryPage from "./pages/GalleryPage";
import EbookHero from "./pages/EbookHero";
import NewsletterPage from "./pages/NewsletterPage";
import PresentationsPage from "./pages/PresentationsPage";
import JournalsPage from "./pages/JournalsPage";
import Dashboard from "./admin/dashboard/Dashboard";
import AdminLayout from "./admin/layout/AdminLayout";
import ResourceList from "./admin/resources/ResourceList";
import AddResource from "./admin/resources/AddResource";
function App() {
  return (
    <>
      <Navbar />

      <Routes>
         {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="resources" element={<ResourceList />} />
          <Route path="resources/add" element={<AddResource />} />
        </Route>
      


        {/* Website Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Ncvet" element={<Ncvet />} />
        <Route path="/President" element={<PresidentMessage />} />
        <Route path="/Quality" element={<Quality />} />
        <Route path="/Training" element={<TrainingMethodology />} />
        <Route path="/newsletter" element={<NewsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/EbookHero" element={<EbookHero />} />
        <Route path="/journals" element={<JournalsPage />} />

        <Route path="/newsletterinner" element={<NewsletterPage />} />

        <Route path="/presentations" element={<PresentationsPage />} />
        <Route path="/ComingSoon" element={<ComingSoon />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;