import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Education from "./components/Education";
import Learning from "./components/Learning";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useTheme from "./hooks/useTheme";
import useLeetCodeStats from "./hooks/useLeetCodeStats";
import {
  profile,
  heroStats,
  about,
  skillGroups,
  projects,
  leetcode,
  achievements,
  education,
  learning,
} from "./data/portfolio";

export default function App() {
  const { theme, toggle } = useTheme();
  const {
    stats: liveLeetcode,
    badges: leetcodeBadges,
    activeBadge: activeLeetcodeBadge,
    status: leetcodeStatus,
    updatedAt: leetcodeUpdatedAt,
    refresh: refreshLeetcode,
  } = useLeetCodeStats(leetcode);
  const currentHeroStats = heroStats.map((stat) =>
    stat.label === "LeetCode problems"
      ? { ...stat, value: String(liveLeetcode.solved) }
      : stat,
  );

  return (
    <>
      <Navbar name={profile.name} theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero profile={profile} stats={currentHeroStats} />
        <About about={about} />
        <Skills groups={skillGroups} />
        <Projects projects={projects} />
        <Achievements
          leetcode={liveLeetcode}
          leetcodeBadges={leetcodeBadges}
          activeLeetcodeBadge={activeLeetcodeBadge}
          leetcodeStatus={leetcodeStatus}
          leetcodeUpdatedAt={leetcodeUpdatedAt}
          onRefreshLeetcode={refreshLeetcode}
          achievements={achievements}
          leetcodeUrl={profile.links.leetcode}
        />
        <Education education={education} />
        <Learning learning={learning} />
        <Contact profile={profile} />
      </main>
      <Footer name={profile.name} />
    </>
  );
}
