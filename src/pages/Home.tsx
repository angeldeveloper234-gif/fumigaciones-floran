import React from 'react';
import Hero from '../../components/Hero';
import Services from '../../components/Services';
import Pests from '../../components/Pests';
import Methods from '../../components/Methods';
import Certifications from '../../components/Certifications';
import LocationMap from '../../components/LocationMap';
import Contact from '../../components/Contact';

const Home: React.FC = () => {
    return (
        <>
            <Hero />
            <Services />
            <Pests />
            <Methods />
            <Certifications />
            <LocationMap />
            <Contact />
        </>
    );
};

export default Home;
