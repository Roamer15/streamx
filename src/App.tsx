import "./App.css";
import { lazy, Suspense } from "react";
import Navbar from "./components/navbar";
import { BrowserRouter, Routes, Route } from "react-router";
import SidebarProvider from "./context/SidebarContext";
import { DetailMovieProvider } from "./context/DetailMovieProvider";
import { FeedbackProvider } from "./context/FeedbackContext";
import { useFeedback } from "./hooks/useFeedback";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import OfflineBanner from "./components/OfflineBanner";
import InstallPrompt from "./components/InstallPrompt";

const DetailsPage = lazy(() => import("./pages/DetailsPage"));
const TVDetailsPage = lazy(() => import("./pages/TVDetailsPage"));
const Search = lazy(() => import("./pages/Search"));
const Movies = lazy(() => import("./pages/Movies"));
const Series = lazy(() => import("./pages/Series"));
const Browse = lazy(() => import("./pages/Browse"));
const Favourites = lazy(() => import("./pages/Favourites"));
const FeedbackModal = lazy(() => import("./components/FeedbackModal"));

function AppContent() {
  const { isFeedbackModalOpen, closeFeedbackModal } = useFeedback();

  return (
    <DetailMovieProvider>
      <Navbar />
      <main
        className="transition-all duration-300 pt-14"
      >
        <ScrollToTop />
        <Suspense
          fallback={
            <div className="min-h-screen" style={{ background: "#0e0e0e" }} />
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/details/movie/:id" element={<DetailsPage />}/>
            <Route path="/details/tv/:id" element={<TVDetailsPage />}/>
            <Route path="/search" element={<Search />} />
            <Route path="/movies" element={<Movies/>} />
            <Route path="/series" element={<Series/>} />
            <Route path="/browse/:slug" element={<Browse />} />
            <Route path="/favourites" element={<Favourites />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <Suspense fallback={null}>
        <FeedbackModal isOpen={isFeedbackModalOpen} onClose={closeFeedbackModal} />
      </Suspense>
      <OfflineBanner />
      <InstallPrompt />
    </DetailMovieProvider>
  );
}

function App() {
  return (
    <FeedbackProvider>
      <SidebarProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </SidebarProvider>
    </FeedbackProvider>
  );
}

export default App;
