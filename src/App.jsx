import { useEffect } from 'react';
import './App.css';
import Sidebar from './components/layout/Sidebar';
import SocialBar from './components/layout/SocialBar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';
import ThemeToggle from './components/ui/ThemeToggle';
import { useTheme } from './context/ThemeContext';

function App() {
  const { isDark } = useTheme();

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      isDark ? 'dark' : 'light'
    );
  }, [isDark]);

  return (
    <div className="app">
      <Sidebar position="left" />
      <ThemeToggle />

      <main className="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Sidebar position="right" />
      <SocialBar />
    </div>
  );
}

export default App;