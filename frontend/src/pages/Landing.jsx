import React from "react";
import { LoadingScreen } from "../components/site/LoadingScreen";
import { Navbar } from "../components/site/Navbar";
import { Hero } from "../components/site/Hero";
import { About } from "../components/site/About";
import { Services } from "../components/site/Services";
import { WhyChooseUs } from "../components/site/WhyChooseUs";
import { Schedule } from "../components/site/Schedule";
import { Pricing } from "../components/site/Pricing";
import { Trainers } from "../components/site/Trainers";
import { Testimonials } from "../components/site/Testimonials";
import { Gallery } from "../components/site/Gallery";
import { Contact } from "../components/site/Contact";
import { Footer } from "../components/site/Footer";
import { FloatingButtons } from "../components/site/FloatingButtons";

export default function Landing() {
    return (
        <div data-testid="landing-page" className="min-h-screen bg-[#0a0a0a] text-white">
            <LoadingScreen />
            <Navbar />
            <main>
                <Hero />
                <About />
                <Services />
                <WhyChooseUs />
                <Schedule />
                <Pricing />
                <Trainers />
                <Testimonials />
                <Gallery />
                <Contact />
            </main>
            <Footer />
            <FloatingButtons />
        </div>
    );
}
