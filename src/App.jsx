import { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LessonsSection from './components/LessonsSection';
import PartnersSection from './components/PartnersSection';
import CourseSection from './components/CourseSection';
import StatsSection from './components/StatsSection';
import LearningPaceSection from './components/LearningPaceSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
    useEffect(() => {
        // Initialize Lenis smooth scrolling
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false,
        });

        const raf = (time) => {
            lenis.raf(time);
            requestAnimationFrame(raf);
        };

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <div className="App">
            <Navbar />
            <Hero />
            <LessonsSection />
            <PartnersSection />
            <CourseSection />
            <StatsSection />
            <LearningPaceSection />
            <TestimonialsSection />
            <CTASection />
            <Footer />
        </div>
    );
}

export default App;
