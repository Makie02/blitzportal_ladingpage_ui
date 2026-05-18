import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import ProductPreview from './components/ProductPreview'; // ← BAGONG IMPORT
import HowItWorks from './components/HowItWorks';
import BookDemo from './components/BookDemo';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-body bg-blitz-bg text-gray-800">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <ProductPreview /> {/* ← BAGONG SECTION — screenshots dito */}
      <HowItWorks />
      <BookDemo />
      <Footer />
    </div>
  );
}

export default App;