import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { MissionVision } from './components/MissionVision';
import { WhyUs } from './components/WhyUs';
import { Values } from './components/Values';
import { Team } from './components/Team';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <main>
        <Hero />
        <About />
        <MissionVision />
        <WhyUs />
        <Values />
        <Team />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}