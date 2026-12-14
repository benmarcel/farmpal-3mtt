import { Link } from 'react-router-dom';
export default function Footer() {
 return (
<footer className="bg-light-primary text-light-on-primary mt-8">
<div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-12 grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
<div className="md:col-span-5 flex flex-col gap-gutter-md">
<div className="flex items-center gap-gutter-sm">
<svg aria-hidden="true" className="w-10 h-10 shrink-0" fill="none" viewBox="0 0 64 64">
<circle cx="32" cy="32" fill="#FFFFFF" r="30" stroke="#CBEBCC" strokeWidth="2.5"></circle>
<circle cx="32" cy="32" fill="#F1F5ED" r="25"></circle>
<path d="M32 12V46" stroke="#166534" strokeLinecap="round" strokeWidth="2.2"></path>
<path d="M24 18C24 22 27 25 32 25C32 20 29 17 24 18Z" fill="#84CC16"></path>
<path d="M40 18C40 22 37 25 32 25C32 20 35 17 40 18Z" fill="#166534"></path>
<path d="M22 26C22 30 26 32 32 32C32 27 28 24 22 26Z" fill="#D97706"></path>
<path d="M42 26C42 30 38 32 32 32C32 27 36 24 42 26Z" fill="#D97706"></path>
<rect fill="#004C22" height="14" rx="3" width="50" x="7" y="29"></rect>
<text fill="#FFFFFF" fontFamily="Instrument Sans, sans-serif" fontSize="9.5" fontWeight="700" letterSpacing="0.8" textAnchor="middle" x="32" y="39">FARMPAL</text>
</svg>
<span className="font-headline text-headline-md text-light-on-primary">FarmPal</span>
</div>
<p className="font-body text-body-sm text-light-secondary-container max-w-sm text-pretty">
            Your smart assistant for agriculture. Connecting farmers and extension officers for healthier harvests.
          </p>
</div>
<div className="md:col-span-3 flex flex-col gap-gutter-sm">
<h3 className="font-title text-title-md text-light-on-primary">Platform</h3>
<Link className="font-body text-body-sm text-light-secondary-container hover:text-light-on-primary" to="/">Home</Link>
<Link className="font-body text-body-sm text-light-secondary-container hover:text-light-on-primary" to="/chat">Chat</Link>
<Link className="font-body text-body-sm text-light-secondary-container hover:text-light-on-primary" to="/contact-expert">Contact-expert</Link>
</div>
<div className="md:col-span-4 flex flex-col gap-gutter-sm">
<h3 className="font-title text-title-md text-light-on-primary">Farm Operations</h3>
<Link className="font-body text-body-sm text-light-secondary-container hover:text-light-on-primary" to="/inventory">Inventory</Link>
<Link className="font-body text-body-sm text-light-secondary-container hover:text-light-on-primary" to="/weather">Weather</Link>
<a className="font-body text-body-sm text-light-secondary-container hover:text-light-on-primary" href="#roles">Farmer &amp; Extensionist Login</a>
</div>
</div>
<div className="border-t border-light-primary-container">
<div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
<span className="font-body text-body-sm text-light-secondary-container">© 2026 FarmPal. All rights reserved.</span>
<span className="font-body text-body-sm text-light-secondary-container">Smart Agriculture Support</span>
</div>
</div>
</footer>
 );
}
