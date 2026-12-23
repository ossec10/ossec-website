import { useCallback, useEffect, useState } from "react";
import {
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from "react-router-dom";

import AboutSection from "./components/AboutSection";
import BoardSection from "./components/BoardSection";
import CalendarSection from "./components/CalendarSection";
import ContactSection from "./components/ContactSection";
import DarkModeAura from "./components/DarkModeAura";
import EcosystemSection from "./components/EcosystemSection";
import EventCalendar from "./components/EventCalendar";
import EventsSection from "./components/EventsSection";
import HomeStorySection from "./components/HomeStorySection";
import InstallPartyPage from "./components/InstallPartyPage";
import LoadingScreen from "./components/LoadingScreen";
import NavBar from "./components/NavBar";
import NotFoundPage from "./components/NotFoundPage";
import ProjectsPage from "./components/ProjectsPage";
import ShirtSection from "./components/ShirtSection";
import SponsorsSection from "./components/SponsorsSection";

/* ======================================================== */
/* INDEPENDENT EVENT PAGES                                  */
/* ======================================================== */

import TuniHackPage from "./components/TuniHackPage";
import ResourcesPage from "./components/ResourcesPage";

const SITE_TITLE =
  "OSSEC | Open source and cybersecurity club at ENSI";

// Pages with their own content. Every other known path is a home section.
const pageTitles = {
  "/calendar": "Events calendar",
  "/projects": "Projects",
  "/resources": "Cybersecurity resources",
  "/tunihack": "TuniHack",
  "/install-party": "Install Party",
};

const homePaths = [
  "/",
  "/about",
  "/ecosystem",
  "/board",
  "/shirt",
  "/events",
  "/sponsors",
  "/contact",
];

/* ======================================================== */
/* HOME PAGE                                                */
/* ======================================================== */

const HomePage = () => {
  return (
    <main className="relative z-10">
      <HomeStorySection />

      <AboutSection />

      <CalendarSection />

      <EcosystemSection />

      <BoardSection />

      <ShirtSection />

      <EventsSection />

      <SponsorsSection />

      <ContactSection />
    </main>
  );
};

/* ======================================================== */
/* SECTION PAGE                                             */
/* ======================================================== */

const SectionPage = ({ sectionId }) => {
  // A new key on every click, so choosing the same link again still scrolls.
  const { key } = useLocation();

  useEffect(() => {
    const scrollToSection = () => {
      if (sectionId === "home") {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });

        return;
      }

      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    };

    const timeout = setTimeout(
      scrollToSection,
      100,
    );

    return () => clearTimeout(timeout);
  }, [sectionId, key]);

  return <HomePage />;
};

/* ======================================================== */
/* APP                                                      */
/* ======================================================== */

function App() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  // "loading" -> "leaving" (the page shows behind the fading graph) -> "done"
  const [phase, setPhase] = useState("loading");
  const handleLeave = useCallback(() => setPhase("leaving"), []);
  const handleDone = useCallback(() => setPhase("done"), []);

  useEffect(() => {
    const path = pathname.replace(/(.)\/$/, "$1");
    const isHome = homePaths.includes(path);

    document.title = isHome
      ? SITE_TITLE
      : `${pageTitles[path] ?? "Page not found"} | OSSEC`;

    // Home sections scroll themselves. Back and forward keep their position.
    if (!isHome && navigationType !== "POP") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, navigationType]);

  return (
    <>
      {phase !== "done" && (
        <LoadingScreen onLeave={handleLeave} onDone={handleDone} />
      )}

    <div
      inert={phase === "loading"}
      style={
        phase === "loading"
          ? { visibility: "hidden" }
          : undefined
      }
      className="
        relative
        min-h-screen

        overflow-x-clip

        bg-[#F8FBFC]
        text-[#122150]

        dark:bg-[#080D1A]
        dark:text-white
      "
    >
      {/* ====================================================== */}
      {/* ONE GLOBAL WEBSITE BACKGROUND                         */}
      {/* ====================================================== */}

      <div
        className="
          pointer-events-none
          fixed
          inset-0
          z-0
        "
        aria-hidden="true"
      >
        {/* ==================================================== */}
        {/* CONTINUOUS GRID                                      */}
        {/* ==================================================== */}

        <div
          className="
            absolute
            inset-0

            opacity-[0.025]

            [background-image:linear-gradient(#122150_1px,transparent_1px),linear-gradient(90deg,#122150_1px,transparent_1px)]
            [background-size:55px_55px]

            dark:opacity-[0.035]

            dark:[background-image:linear-gradient(#ffffff_1px,transparent_1px),linear-gradient(90deg,#ffffff_1px,transparent_1px)]
          "
        />

        {/* ==================================================== */}
        {/* GLOBAL LEFT AMBIENT GLOW                             */}
        {/* ==================================================== */}

        <div
          className="
            absolute

            -left-64
            top-[15vh]

            size-[520px]

            rounded-full

            bg-[#2A7999]/[0.08]

            blur-[140px]

            dark:bg-[#2A7999]/[0.09]
          "
        />

        {/* ==================================================== */}
        {/* GLOBAL RIGHT AMBIENT GLOW                            */}
        {/* ==================================================== */}

        <div
          className="
            absolute

            -right-64
            top-[55vh]

            size-[560px]

            rounded-full

            bg-[#122150]/[0.06]

            blur-[150px]

            dark:bg-[#2A7999]/[0.07]
          "
        />
      </div>

      {/* ====================================================== */}
      {/* DARK MODE KALI AURA                                    */}
      {/* ====================================================== */}

      <DarkModeAura />

      {/* ====================================================== */}
      {/* NAVBAR                                                 */}
      {/* ====================================================== */}

      <NavBar />

      {/* ====================================================== */}
      {/* ROUTES                                                 */}
      {/* ====================================================== */}

      <div className="relative z-10">
        <Routes>
          {/* ================================================== */}
          {/* HOME                                              */}
          {/* ================================================== */}

          <Route
            path="/"
            element={
              <SectionPage sectionId="home" />
            }
          />

          {/* ================================================== */}
          {/* ABOUT                                             */}
          {/* ================================================== */}

          <Route
            path="/about"
            element={
              <SectionPage sectionId="about" />
            }
          />

          {/* ================================================== */}
          {/* ECOSYSTEM                                         */}
          {/* ================================================== */}

          <Route
            path="/ecosystem"
            element={
              <SectionPage sectionId="ecosystem" />
            }
          />

          {/* ================================================== */}
          {/* BOARD                                             */}
          {/* ================================================== */}

          <Route
            path="/board"
            element={
              <SectionPage sectionId="board" />
            }
          />

          {/* ================================================== */}
          {/* CLUB DROP                                         */}
          {/* ================================================== */}

          <Route
            path="/shirt"
            element={
              <SectionPage sectionId="shirt" />
            }
          />

          {/* ================================================== */}
          {/* EVENTS                                            */}
          {/* ================================================== */}

          <Route
            path="/events"
            element={
              <SectionPage sectionId="events" />
            }
          />

          <Route
            path="/calendar"
            element={<EventCalendar />}
          />

          <Route
            path="/projects"
            element={<ProjectsPage />}
          />

          {/* ================================================== */}
          {/* SPONSORS                                          */}
          {/* ================================================== */}

          <Route
            path="/sponsors"
            element={
              <SectionPage sectionId="sponsors" />
            }
          />

          {/* ================================================== */}
          {/* CONTACT                                           */}
          {/* ================================================== */}

          <Route
            path="/contact"
            element={
              <SectionPage sectionId="contact" />
            }
          />

          {/* ================================================== */}
          {/* INDEPENDENT EVENT PAGES                           */}
          {/* ================================================== */}

          <Route
            path="/tunihack"
            element={<TuniHackPage />}
          />

          <Route
            path="/install-party"
            element={<InstallPartyPage />}
          />

          <Route
            path="/resources"
            element={<ResourcesPage />}
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </div>
    </>
  );
}

export default App;
