const AuthLayout = ({
  children,
  title,
  description,
  icon = "lock",
  backgroundImage = "/images/farm-auth.webp",
  brandHeading = "Better decisions.",
  brandSubheading = "Healthier harvests.",
  brandDescription = "Manage your farm, connect with experts and make informed farming decisions with FarmPal.",
}) => {
  return (
    <main className="h-[calc(100dvh-5rem)] grid grid-cols-1 lg:grid-cols-2 overflow-hidden bg-light-surface font-body">
      {/* Left Branding Section */}
      <section className="hidden lg:flex relative overflow-hidden flex-col justify-between p-8 xl:p-10 bg-light-primary text-white">
        {/* Background Image */}
        <img
          src={backgroundImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-light-primary via-light-primary/35 to-black/25" />

        {/* Brand */}
        {/* <div className="relative z-10 flex items-center gap-3">
          <img
            src="/farmpal-logo.png"
            alt="FarmPal logo"
            className="w-12 h-12 object-contain rounded-full bg-white p-1"
          />

          <span className="font-headline text-headline-md text-white">
            FarmPal
          </span>
        </div> */}

        {/* Bottom Content */}
        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-label-sm mb-4">
            <span className="material-symbols-outlined text-lg">eco</span>
            Smart Agriculture Assistant
          </div>

          <h2 className="font-headline text-4xl xl:text-5xl leading-tight mb-3">
            {brandHeading}

            <span className="block text-light-secondary-container">
              {brandSubheading}
            </span>
          </h2>

          <p className="text-body-md text-white/85 max-w-md">
            {brandDescription}
          </p>

          {/* Compact Feature Indicators */}
          <div className="flex flex-wrap gap-2 mt-5">
            {[
              { icon: "forum", text: "AI Assistant" },
              { icon: "cloud", text: "Weather" },
              { icon: "inventory_2", text: "Inventory" },
            ].map((feature) => (
              <div
                key={feature.icon}
                className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-3 py-2"
              >
                <span className="material-symbols-outlined text-lg">
                  {feature.icon}
                </span>

                <span className="text-label-sm">{feature.text}</span>
              </div>
            ))}
          </div>

          <p className="text-body-sm text-white/60 mt-22">
            © {new Date().getFullYear()} FarmPal. All rights reserved.
          </p>
        </div>
      </section>

      {/* Right Authentication Section */}
      <section className="min-h-0 overflow-y-auto flex flex-col px-5 sm:px-10 py-5">
        <div className="w-full max-w-md mx-auto my-auto">
          {/* Form Header */}
          <div className="mb-5">
            <div className="w-10 h-10 rounded-md bg-light-secondary-container text-light-primary flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-2xl">{icon}</span>
            </div>

            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              {title}
            </h1>

            <p className="text-body-sm text-light-on-surface-variant mt-1">
              {description}
            </p>
          </div>

          {children}
        </div>
      </section>
    </main>
  );
};

export default AuthLayout;
