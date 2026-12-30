import "./App.css";
import "./styles/portfolioCaseStudies.css";
import { HashRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { ExternalRedirect } from "./components/ExternalRedirect";
import { creativePortfolioUrl, eventsPortfolioUrl } from "./data/externalPortfolios";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ContactPage } from "./pages/ContactPage";
import { ResumePage } from "./pages/ResumePage";
import { SonifyingHourglassPage } from "./pages/projects/SonifyingHourglassPage";
import { FicSonPage } from "./pages/projects/FicSonPage";
import { NeoviciProjectPage } from "./pages/projects/NeoviciProjectPage";
import { KthProjectPage } from "./pages/projects/KthProjectPage";
import { SideNav } from "./components/SideNav";
import { BackToTop } from "./components/BackToTop";
import { ScrollToTopOnNavigation } from "./components/ScrollToTopOnNavigation";

function App() {
  return (
    <HashRouter>
      <SideNav />
      <ScrollToTopOnNavigation />
      <BackToTop />

      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/events" element={<ExternalRedirect url={eventsPortfolioUrl} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/projects/fictitious-soundscapes"
            element={<FicSonPage />}
          />
          <Route
            path="/projects/sonifying-hourglass"
            element={<SonifyingHourglassPage />}
          />
          <Route
            path="/projects/indie-film-music-contest"
            element={<ExternalRedirect url={creativePortfolioUrl + "#film-scoring"} />}
          />
          <Route path="/projects/music-portfolio" element={<ExternalRedirect url={creativePortfolioUrl + "#arrangements"} />} />
          <Route path="/creative" element={<ExternalRedirect url={creativePortfolioUrl} />} />
          <Route path="/projects/neovici" element={<NeoviciProjectPage />} />
          <Route path="/projects/kth" element={<KthProjectPage />} />
        </Routes>
      </main>
    </HashRouter>
  );
}

export default App;
