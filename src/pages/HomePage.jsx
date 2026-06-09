import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Seo from '../components/layout/Seo';
import Hero from '../components/home/Hero';
import Ticker from '../components/home/Ticker';
import Trust from '../components/home/Trust';
import Services from '../components/home/Services';
import Why from '../components/home/Why';
import VaptDetail from '../components/home/VaptDetail';
import Process from '../components/home/Process';
import FAQ from '../components/home/FAQ';
import CTABanner from '../components/home/CTABanner';
import BookingModal from '../components/home/BookingModal';
import '../styles/home.css';

function HomePage() {
  return (
    <>
      <Seo />
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Trust />
        <Services />
        <Why />
        <VaptDetail />
        <Process />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
      <BookingModal />
    </>
  );
}

export default HomePage;
