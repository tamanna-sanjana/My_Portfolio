import React from 'react';
import HeroSection from '../../Components/FrontEnd/HomePage/HeroSection';
import AboutSection from '../../Components/FrontEnd/HomePage/AboutSection';
import Services from '../../Components/FrontEnd/HomePage/Services';
import Summery from '../../Components/FrontEnd/HomePage/Summery';
import Contact from '../../Components/FrontEnd/HomePage/Contact';



const Home = () => {
     return (
          <>
               <HeroSection></HeroSection>
               <AboutSection></AboutSection>
               <Services></Services>
               <Summery></Summery>
             
               <Contact></Contact>
          </>
     );
};

export default Home;