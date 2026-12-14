export default function FieldSnapshot() {
 return (
<div className="lg:col-span-5 relative flex items-center justify-center py-gutter-md">
{/* Soft Botanical Backdrop */}
<div aria-hidden="true" className="absolute w-72 h-96 md:w-80 md:h-[430px] rounded-full bg-light-secondary-container translate-x-4 translate-y-4"></div>
{/* Capsule-Masked Zero-Latency Botanical Scene + Field Snapshot */}
<div className="relative w-72 h-96 md:w-80 md:h-[430px] rounded-full overflow-hidden border-4 border-light-surface-container-lowest shadow-md bg-light-primary flex flex-col justify-between p-gutter-lg text-light-on-primary">
{/* Inline SVG Sunlit Terraced Hills Backdrop */}
<svg aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" fill="none" preserveAspectRatio="xMidYMid slice" viewBox="0 0 320 430">
<circle cx="235" cy="78" fill="#84CC16" fillOpacity="0.22" r="44"></circle>
<circle cx="235" cy="78" fill="#D97706" fillOpacity="0.35" r="24"></circle>
<path d="M0 245C68 205 145 220 215 250C260 270 295 262 320 245V430H0V245Z" fill="#166534"></path>
<path d="M0 305C85 275 165 292 238 320C278 335 302 328 320 315V430H0V305Z" fill="#49654D" fillOpacity="0.7"></path>
<path d="M0 362C95 340 190 355 320 382V430H0V362Z" fill="#004C22"></path>
</svg>
{/* Top Capsule Header */}
<div className="relative z-10 flex flex-col items-center text-center gap-gutter-xs pt-gutter-md">
<span className="w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-primary flex items-center justify-center">
<span aria-hidden="true" className="material-symbols-outlined text-title-lg">eco</span>
</span>
<span className="font-label text-label-sm text-light-secondary-container uppercase tracking-wider">Sample Field Snapshot</span>
</div>
{/* Center Live Field Card */}
<div className="relative z-10 bg-light-surface-container-lowest text-light-on-surface rounded-lg p-gutter-md shadow-md flex flex-col gap-gutter-sm">
<div className="flex items-center justify-between gap-gutter-sm">
<span className="font-label text-label-sm text-light-on-surface-variant">Soil Moisture</span>
<span className="font-mono text-mono-md text-light-primary tabular-nums">68% Optimal</span>
</div>
<div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
<div className="w-2/3 h-full rounded-full bg-light-primary-container"></div>
</div>
<div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant">
<span className="font-body text-body-sm text-light-on-surface-variant">Next Rain</span>
<span className="font-label text-label-sm text-light-on-surface tabular-nums">2:00 PM Today</span>
</div>
</div>
{/* Bottom Capsule Spacing */}
<div aria-hidden="true" className="relative z-10 h-6"></div>
</div>
{/* Floating Real-Time Metric Card */}
<div className="absolute -bottom-2 left-2 md:left-0 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md shadow-md flex items-center gap-gutter-md">
<div className="w-11 h-11 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
<span aria-hidden="true" className="material-symbols-outlined text-title-lg">partly_cloudy_day</span>
</div>
<div className="flex flex-col">
<span className="font-label text-label-sm text-light-on-surface-variant">Field Advisory</span>
<span className="font-title text-title-md text-light-on-surface tabular-nums">Connect with Experts</span>
</div>
</div>
{/* Floating Botanical Accent Pill */}
<div className="absolute top-6 right-0 md:right-2 bg-light-primary text-light-on-primary rounded-full px-gutter-md py-2 shadow-md flex items-center gap-gutter-xs">
{/* COMPONENT: badge-dot */}
<span aria-label="Officers online" className="inline-block w-2.5 h-2.5 rounded-full bg-leaf-lime" role="status"></span>
<span className="font-label text-label-sm tabular-nums">Expert Support</span>
</div>
</div>
 );
}
