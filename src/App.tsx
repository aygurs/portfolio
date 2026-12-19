import styles from './App.module.css';
import Header from './components/Header';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/Hero';
import SiteBackground from './components/SiteBackground';
import PortfolioContent from './components/PortfolioContent';
import Quote from './components/Quote';
import Journal from './components/Journal';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <LoadingScreen />
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>
      <SiteBackground />
      <Header />
      <main id="main" className={styles.main}>
        <Hero />
        <PortfolioContent />
        <Quote />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
