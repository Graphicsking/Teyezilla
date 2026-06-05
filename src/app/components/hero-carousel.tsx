"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { withBasePath } from "../lib/site-paths";

const navItems = ["Home", "Explore Packages", "Hotel Bookings", "About Us"];

const searchFields = [
  {
    label: "Where?",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
  },
  {
    label: "When?",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M3 10h18" />
        <path d="M8 14h.01" />
        <path d="M12 14h.01" />
        <path d="M16 14h.01" />
        <path d="M8 18h.01" />
        <path d="M12 18h.01" />
      </svg>
    ),
  },
  {
    label: "Guests?",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const heroSlides = [
  {
    image: withBasePath("/images/hero-1.png"),
    alt: "Travelers relaxing on a safari boat under a canvas shade",
  },
  {
    image: withBasePath("/images/hero-2.png"),
    alt: "Rhinoceroses grazing across an open safari landscape",
  },
  {
    image: withBasePath("/images/hero-3.png"),
    alt: "Luxury hotel loungers overlooking sunlit mountain ranges",
  },
  {
    image: withBasePath("/images/hero-4.png"),
    alt: "Campers watching sunset from a mountain campsite",
  },
];

export function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const slideTimer = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(slideTimer);
  }, []);

  return (
    <section className="relative isolate h-[600px] overflow-hidden font-sans text-neutral-white md:h-[640px] lg:h-[680px] xl:h-[720px]">
      <div
        className="absolute inset-0 flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${activeSlide * 100}%)` }}
      >
        {heroSlides.map((slide, index) => (
          <div key={slide.image} className="relative h-full w-full flex-none">
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-neutral-black/42" />
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-black/10 via-neutral-black/0 to-neutral-black/36" />

      <header className="relative z-10 mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 py-7 md:px-10 lg:px-12">
        <a
          href="#"
          className="relative block h-[58px] w-[70px] shrink-0"
          aria-label="Teyezilla Adventures home"
        >
          <Image
            src={withBasePath("/images/logo.png")}
            alt="Teyezilla Adventures"
            fill
            priority
            sizes="70px"
            className="object-contain"
          />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) => {
            const isActive = item === "Home";

            return (
              <a
                key={item}
                href="#"
                aria-current={isActive ? "page" : undefined}
                className={`group relative pb-3 text-[16px] leading-[1.4] text-neutral-white transition-colors hover:text-primary-200 ${
                  isActive ? "font-bold" : "font-medium"
                }`}
              >
                {item}
                <span
                  className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-neutral-white transition-transform ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
          <a
            href="#"
            className="rounded-lg bg-[#0f9f78] px-6 py-4 text-[16px] font-medium leading-[1.4] text-neutral-white transition-colors hover:bg-[#10b981]"
          >
            Contact Us
          </a>
        </nav>

        <a
          href="#"
          className="rounded-lg bg-[#0f9f78] px-4 py-3 text-[16px] font-medium leading-[1.4] text-neutral-white transition-colors hover:bg-[#10b981] lg:hidden"
        >
          Contact Us
        </a>
      </header>

      <div className="relative z-10 mx-auto flex h-[calc(100%-114px)] w-full max-w-[1600px] flex-col px-6 pb-8 pt-[88px] md:px-10 md:pt-[100px] lg:px-12 lg:pt-[112px]">
        <div className="mx-auto max-w-[1030px] text-center">
          <h1 className="text-[42px] font-bold leading-[1.2] sm:text-[60px]">
            Adventurous Safari
          </h1>
          <p className="mx-auto mt-6 max-w-[980px] text-[18px] font-normal leading-[1.35] text-neutral-white sm:text-[20px]">
            Lorem ipsum dolor sit amet consectetur. Donec vitae nunc lacinia et
            sapien augue imperdiet vestibulum convallis. Vel id condimentum at
            pretium tellus mi ac pretium. Pretium pretium a purus nunc sed nunc
            vivamus dictum. Elit.
          </p>
        </div>

        <div
          className="mx-auto mt-11 grid w-full max-w-[1056px] gap-4 rounded-lg bg-neutral-white p-3 shadow-2xl sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_0.95fr]"
          role="search"
        >
          {searchFields.map((field) => (
            <button
              key={field.label}
              type="button"
              className="flex h-[60px] items-center gap-4 rounded-lg bg-[#f2f2f2] px-6 text-left text-[14px] font-medium leading-[1.4] text-dark-black-500 transition-colors hover:bg-neutral-zircon"
            >
              <span className="text-dark-black-400 [&>svg]:h-5 [&>svg]:w-5">{field.icon}</span>
              <span>{field.label}</span>
            </button>
          ))}
          <button
            type="button"
            className="h-[60px] rounded-lg bg-[#0f9f78] px-8 text-center text-[16px] font-medium leading-[1.4] text-neutral-white transition-colors hover:bg-[#10b981] sm:col-span-2 lg:col-span-1"
          >
            Search
          </button>
        </div>

        <div className="mt-auto pt-12">
          <div
            className="absolute right-12 top-[394px] hidden flex-col items-center gap-5 lg:flex xl:right-14"
            aria-label="Hero slides"
          >
            {heroSlides.map((slide, index) => {
              const isActive = activeSlide === index;

              return (
                <button
                  key={slide.image}
                  type="button"
                  aria-label={`Show hero slide ${index + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setActiveSlide(index)}
                  className={`h-4 w-4 rounded-full transition-all ${
                    isActive
                      ? "border-2 border-neutral-white bg-neutral-black/20 shadow-[inset_0_0_0_3px_rgba(255,255,255,0.9)]"
                      : "bg-neutral-white hover:bg-primary-200"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
