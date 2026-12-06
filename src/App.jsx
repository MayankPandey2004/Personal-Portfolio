import { lazy, Suspense, useEffect } from 'react';
import Lenis from 'lenis';
import './App.css';
import Banner from './components/Banner';
import NavBar from './components/NavBar';
import Skills from './components/Skills';
import Projects from './components/Projects';
import 'bootstrap/dist/css/bootstrap.min.css'
import Contact from './components/Contact';
import Footer from './components/Footer';
import Highlights from './components/Highlights';
import WorkExperience from './components/WorkExperience';

const Scene = lazy(() => import('./scene/Scene'));

function App() {
  useEffect(() => {
    const lenis = new Lenis();
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  return (
    <>
      <Suspense fallback={null}><Scene /></Suspense>
      <div className="App">
        <NavBar/>
        <Banner/>
        <Skills/>
        <WorkExperience/>
        <Projects/>
        <Highlights/>
        <Contact/>
        <Footer/>
      </div>
    </>
  );
}

export default App;
