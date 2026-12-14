import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import RoleSelection from '../components/RoleSelection';
import FarmTools from '../components/FarmTools';
import Footer from '../components/Footer';
// import '../farmpal.css';
export default function FarmPalHome() {
 const { hash } = useLocation();
 useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }); }, [hash]);
 return (
 <div className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased">
 <main id="home">
 <HeroSection />
 <RoleSelection />
 <FarmTools />
<section className="py-12 bg-light-surface">
<div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
<div className="rounded-xl bg-light-primary text-light-on-primary p-gutter-xl md:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-xl">
<div className="flex flex-col items-start gap-gutter-sm max-w-2xl">
<h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
                Real-Time Support That Grows With Your Harvest
              </h2>
<p className="font-body text-body-md text-light-secondary-container text-pretty">
                Bridging farmers and extensionists with reliable field data, instant chat, and timely crop advice.
              </p>
</div>
<div className="flex flex-wrap items-center gap-gutter-md shrink-0">
<a className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change" href="#roles">
<span>Join FarmPal Today</span>
<span aria-hidden="true" className="material-symbols-outlined text-title-md">arrow_forward</span>
</a>
</div>
</div>
</div>
</section>
 </main>
 <Footer />
 </div>
 );
}
