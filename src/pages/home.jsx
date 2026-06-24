// pages/home.jsx
import { useState, useEffect } from 'react';
import SkeletonLoader from '../component/home/skeleton/skeleton';
import Hero from '../component/home/hero'
import Practice from '../component/home/practicearea'
import About from '../component/about/about'
import Testimonials from '../component/testimonial/testimonial'
import Footer from '../component/footer/footer'

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SkeletonLoader isLoading={isLoading}>
      <Hero />
      <About />
      <Practice />
      <Testimonials />
      <Footer />
    </SkeletonLoader>
  )
}

export default Home