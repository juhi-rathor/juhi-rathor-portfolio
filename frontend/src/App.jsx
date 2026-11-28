import Navbar from './components/Navbar';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="portfolio-app bg-slate-950 min-h-screen text-slate-100 selection:bg-sky-500/30 selection:text-sky-200">
      <Navbar />
      <main className="pt-16">
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
