import { Link } from 'react-router-dom';
import RoleCard from './RoleCard';
export default function RoleSelection() {
 return (
<section className="bg-light-surface-container-low py-16" id="roles">
<div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
<div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
<h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              How Will You Use FarmPal Today?
            </h2>
<p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Select your role to log in or register for tailored agricultural tools and direct field support.
            </p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-gutter-lg">
{/* Farmer Role Card */}
{/* COMPONENT: card-action */}
<RoleCard className="h-full flex flex-col justify-between gap-gutter-lg p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
<div className="flex flex-col gap-gutter-md">
<header className="flex flex-wrap items-center justify-between gap-gutter-sm">
<div className="flex items-center gap-gutter-md">
<div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
<span aria-hidden="true" className="material-symbols-outlined text-headline-md">agriculture</span>
</div>
<div>
<h3 className="font-headline text-headline-md text-light-on-surface">I'm a Farmer</h3>
<p className="font-body text-body-sm text-light-on-surface-variant">Growers &amp; Farm Managers</p>
</div>
</div>
<span className="shrink-0 px-gutter-sm py-1 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm">Field Access</span>
</header>
<div>
<p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Access tools, ask questions, and connect with extension officers.
                  </p>
</div>
<ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
<li className="flex items-center gap-gutter-sm">
<span aria-hidden="true" className="material-symbols-outlined text-title-md text-light-primary-container">check_circle</span>
<span className="font-body text-body-sm text-light-on-surface">Instant crop &amp; pest Q&amp;A via Smart Chat</span>
</li>
<li className="flex items-center gap-gutter-sm">
<span aria-hidden="true" className="material-symbols-outlined text-title-md text-light-primary-container">check_circle</span>
<span className="font-body text-body-sm text-light-on-surface">Direct messaging with certified extensionists</span>
</li>
<li className="flex items-center gap-gutter-sm">
<span aria-hidden="true" className="material-symbols-outlined text-title-md text-light-primary-container">check_circle</span>
<span className="font-body text-body-sm text-light-on-surface">Inventory &amp; hyperlocal weather tracking</span>
</li>
</ul>
</div>
<footer className="flex flex-wrap items-center gap-gutter-md">
<Link className="role-action-btn inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change" to="/login">
<span>Log In</span>
</Link>
<Link className="role-action-btn inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change" to="/signup">
<span>Register</span>
</Link>
</footer>
</RoleCard>
{/* Extensionist Role Card */}
{/* COMPONENT: card-action */}
<RoleCard className="h-full flex flex-col justify-between gap-gutter-lg p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
<div className="flex flex-col gap-gutter-md">
<header className="flex flex-wrap items-center justify-between gap-gutter-sm">
<div className="flex items-center gap-gutter-md">
<div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
<span aria-hidden="true" className="material-symbols-outlined text-headline-md">psychology</span>
</div>
<div>
<h3 className="font-headline text-headline-md text-light-on-surface">I'm an Extensionist</h3>
<p className="font-body text-body-sm text-light-on-surface-variant">Agronomists &amp; Field Officers</p>
</div>
</div>
<span className="shrink-0 px-gutter-sm py-1 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm">Advisory</span>
</header>
<div>
<p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Help farmers with expert advice and field guidance.
                  </p>
</div>
<ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
<li className="flex items-center gap-gutter-sm">
<span aria-hidden="true" className="material-symbols-outlined text-title-md text-light-primary-container">check_circle</span>
<span className="font-body text-body-sm text-light-on-surface">Respond to real-time farmer inquiries</span>
</li>
<li className="flex items-center gap-gutter-sm">
<span aria-hidden="true" className="material-symbols-outlined text-title-md text-light-primary-container">check_circle</span>
<span className="font-body text-body-sm text-light-on-surface">Share seasonal advisories &amp; treatment plans</span>
</li>
<li className="flex items-center gap-gutter-sm">
<span aria-hidden="true" className="material-symbols-outlined text-title-md text-light-primary-container">check_circle</span>
<span className="font-body text-body-sm text-light-on-surface">Monitor regional weather &amp; crop trends</span>
</li>
</ul>
</div>
<footer className="flex flex-wrap items-center gap-gutter-md">
<Link className="role-action-btn inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change" to="/expert-register">
<span>Log In</span>
</Link>
<Link className="role-action-btn inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change" to="/expert-register">
<span>Register</span>
</Link>
</footer>
</RoleCard>
</div>
</div>
</section>
 );
}
