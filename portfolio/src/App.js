import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useScrollAnimation from "./hooks/useScrollAnimation";

// NOTE: The full-screen <LoadingScreen /> was removed on purpose.
// For its first 2 seconds it covered the whole page with only a spinner and
// kept the real content at opacity 0. Google AdSense treats that as
// "screens without publisher content", so the content now renders immediately.
// (components/LoadingScreen.js is still in the repo if you want it back.)
function App() {
  // The scroll-animation hook runs as soon as the page mounts.
  useScrollAnimation(false);

  return (
    <div className="site">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
