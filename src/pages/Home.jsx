import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import ProblemSolution from '../components/ProblemSolution';
import CollectionGrid from '../components/CollectionGrid';
import UniqueMechanism from '../components/UniqueMechanism';
import ProofSection from '../components/ProofSection';
import OurStory from '../components/OurStory';

export default function Home() {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const element = document.getElementById(location.hash.slice(1));
            if (element) {
                // adding a small delay ensures layout is complete before scrolling
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        } else {
            window.scrollTo(0, 0);
        }
    }, [location]);

    return (
        <>
            <Hero />
            <ProblemSolution />
            <CollectionGrid />
            <UniqueMechanism />
            <ProofSection />
            <OurStory />
        </>
    );
}
