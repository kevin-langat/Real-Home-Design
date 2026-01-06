import PreNav from './components/PreNav';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import AboutUs from './components/AboutUs';
import WhatWeDo from './components/WhatWeDo';
import FeaturedProperties from './components/FeaturedProperties';
import TopCities from './components/TopCities';
import PropertiesForSale from './components/PropertiesForSale';
import ExpertsSection from './components/ExpertsSection';
import Testimonials from './components/Testimonials';
import FAQS from './components/FAQS';
import UpdatesSection from './components/UpdatesSection';
import Footer from './components/Footer';
function App() {
  return (
    <div className='w-[100%]  flex flex-col items-center'>
      <PreNav />
      <NavBar />
      <Hero />
      <Categories />
      <AboutUs />
      <WhatWeDo />
      <FeaturedProperties />
      <TopCities />
      <PropertiesForSale />
      <ExpertsSection />
      <Testimonials />
      <FAQS />
      <UpdatesSection />
      <Footer />
    </div>
  );
}

export default App;
