import { Link } from 'react-router-dom';
export default function FarmTools() {
 return (
<section className="bg-light-surface py-16" id="tools">
<div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
<div className="flex flex-col gap-gutter-xs">
<h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Everything Your Farm Needs in One Place
              </h2>
<p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Jump straight into FarmPal's connected tools for daily field decisions.
              </p>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch gap-gutter-md">
{/* Chat */}
{/* COMPONENT: card-interactive */}
<Link className="h-full group flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low" to="/chat">
<div className="flex flex-col gap-gutter-md">
<div className="w-11 h-11 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
<span aria-hidden="true" className="material-symbols-outlined text-title-lg">forum</span>
</div>
<header className="flex items-center justify-between gap-gutter-sm">
<h3 className="font-title text-title-lg text-light-on-surface">Chat</h3>
<span aria-hidden="true" className="material-symbols-outlined text-light-primary">arrow_forward</span>
</header>
<p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Ask instant questions about soil health, crop diseases, and planting schedules.
                </p>
</div>
</Link>
{/* Contact-expert */}
{/* COMPONENT: card-interactive */}
<Link className="h-full group flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low" to="/contact-expert">
<div className="flex flex-col gap-gutter-md">
<div className="w-11 h-11 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
<span aria-hidden="true" className="material-symbols-outlined text-title-lg">support_agent</span>
</div>
<header className="flex items-center justify-between gap-gutter-sm">
<h3 className="font-title text-title-lg text-light-on-surface">Contact-expert</h3>
<span aria-hidden="true" className="material-symbols-outlined text-light-primary">arrow_forward</span>
</header>
<p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Connect directly with certified extension officers for personalized field guidance.
                </p>
</div>
</Link>
{/* Inventory */}
{/* COMPONENT: card-interactive */}
<Link className="h-full group flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low" to="/inventory">
<div className="flex flex-col gap-gutter-md">
<div className="w-11 h-11 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
<span aria-hidden="true" className="material-symbols-outlined text-title-lg">inventory_2</span>
</div>
<header className="flex items-center justify-between gap-gutter-sm">
<h3 className="font-title text-title-lg text-light-on-surface">Inventory</h3>
<span aria-hidden="true" className="material-symbols-outlined text-light-primary">arrow_forward</span>
</header>
<p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Track seeds, fertilizers, tools, and harvest stock levels across your farm.
                </p>
</div>
</Link>
{/* Weather */}
{/* COMPONENT: card-interactive */}
<Link className="h-full group flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low" to="/weather">
<div className="flex flex-col gap-gutter-md">
<div className="w-11 h-11 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
<span aria-hidden="true" className="material-symbols-outlined text-title-lg">cloud</span>
</div>
<header className="flex items-center justify-between gap-gutter-sm">
<h3 className="font-title text-title-lg text-light-on-surface">Weather</h3>
<span aria-hidden="true" className="material-symbols-outlined text-light-primary">arrow_forward</span>
</header>
<p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Monitor hyperlocal rainfall, temperature shifts, and irrigation windows.
                </p>
</div>
</Link>
</div>
</div>
</section>
 );
}
