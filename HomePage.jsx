import { Link } from 'react-router-dom'
import HeroSection from './components/HeroSection'
import FeaturedCakes from './components/FeaturedCakes'
import AboutSection from './components/AboutSection'
import './HomePage.css'

const HomePage = () => {
  return (
    <div className="home-page">
      <HeroSection />
      <FeaturedCakes />
      <AboutSection />
    </div>
  )
}

export default HomePage