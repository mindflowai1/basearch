import Header from './components/Header';
import Hero from './components/Hero';
import Showcase from './components/Showcase';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import './App.css';

function App() {
  useScrollAnimation();

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Showcase />
        <About />
        <Portfolio />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
