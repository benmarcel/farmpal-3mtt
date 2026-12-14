import { useState } from "react";
import FieldSnapshot from "./FieldSnapshot";
import { Link } from "react-router-dom";
export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-light-surface pt-10 pb-16 md:pt-14 md:pb-20">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
        {/* Left Column: Copy, Actions & Trust Proof */}
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
          {/* COMPONENT: badge-status */}
          <span
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
            role="status"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-body-md text-light-primary"
            >
              eco
            </span>
            <span>Smart Agriculture Assistant</span>
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Welcome to{" "}
            <span className="text-light-primary-container">FarmPal</span>
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Your smart assistant for agriculture. Connect with experts, manage
            your farm, and get real-time support.
          </p>
          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center gap-gutter-md">
            {/* COMPONENT: button-with-icon */}
            <a
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              href="#roles"
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-title-md"
              >
                agriculture
              </span>
              <span>Choose Your Role</span>
            </a>
            {/* COMPONENT: button-secondary */}
            <a
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container hover:border-light-primary"
              href="#tools"
            >
              <span>Explore Farm Tools</span>
            </a>
          </div>
          {/* Social Proof Bar (Instant Monogram Avatars) */}
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <div aria-hidden="true" className="flex items-center -space-x-3">
              <span className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary border-2 border-light-surface-container-lowest flex items-center justify-center font-label text-label-sm">
                AK
              </span>
              <span className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary border-2 border-light-surface-container-lowest flex items-center justify-center font-label text-label-sm">
                JM
              </span>
              <span className="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-light-surface-container-lowest flex items-center justify-center font-label text-label-sm">
                SO
              </span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface tabular-nums">
                  Community
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Farmers &amp; Extensionists
                </span>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-body-md text-amber-gold"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span className="font-label text-label-sm text-light-on-surface tabular-nums">
                  Field
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  support
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* Right Column: Instant-Rendering Organic Capsule Botanical Visual + Live FarmPal Snapshot */}
        <div className="hidden lg:block lg:col-span-5">
          <FieldSnapshot />
        </div>
      </div>
      {/* Quick Ask - Navigate to Chat Page */}
      <div className="max-w-4xl mx-auto px-gutter-md md:px-page-margin mt-12">
        <Link
          to="/chat"
          className="block bg-light-secondary-container p-gutter-sm rounded-xl sm:rounded-full shadow-sm hover:shadow-md transition-all duration-300 group"
        >
          <div className="bg-light-surface-container-lowest rounded-lg sm:rounded-full p-gutter-md sm:p-gutter-xs sm:pl-gutter-lg flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-gutter-sm">
            {/* Chat Icon and Placeholder Text */}
            <div className="flex items-center gap-gutter-sm flex-1">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
              >
                chat
              </span>

              <span className="text-body-md text-light-on-surface-variant">
                Ask about crop pests, fertilizer timing, or local weather...
              </span>
            </div>

            {/* Call to Action */}
            <span className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg group-hover:bg-light-primary-container transition-colors duration-300 shrink-0">
              <span>Ask FarmPal</span>

              <span
                aria-hidden="true"
                className="material-symbols-outlined text-title-md group-hover:translate-x-1 transition-transform duration-300"
              >
                arrow_forward
              </span>
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
