import React, { useEffect, useState } from "react";
import { Title } from "./components/title";
import { SectionAboutMe } from "./components/section-about-me";
import { CardTechnologiesContainer } from "./components/card-technologies-container";
import { SectionChallenges } from "./components/challenges";
import { ExperienceSection } from "./components/experience-section";
import { RootState } from "./store/config";
import { useSelector } from "react-redux";
import { Header } from "./components/header";
import { Certifications } from "./components/certifications";
import { TemporaryExperienceSection } from "./components/temporary-experience-section";
import "./intl/config";

export const App: React.FC = () => {
  const { data } = useSelector((state: RootState) => state.portfolio);
  const [showScrollTopButton, setShowScrollTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTopButton(window.scrollY > 260);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="w-full mx-auto px-4 py-6">
        <Header />
        <Title />
        <SectionAboutMe />
        <CardTechnologiesContainer />
        <ExperienceSection experiences={data.experiences} />
        <TemporaryExperienceSection experiences={data.temporaryExperiences} />
        <SectionChallenges />
        <Certifications />
      </div>
      {showScrollTopButton && (
        <button
          type="button"
          onClick={handleScrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-30 rounded-full bg-gray-800/95 border border-gray-600 p-3 text-white shadow-lg transition hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          ↑
        </button>
      )}
    </div>
  );
};
