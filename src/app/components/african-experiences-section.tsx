import Image from "next/image";
import { withBasePath } from "../lib/site-paths";

const experiences = [
  {
    title: "Hot air balloon ride",
    price: "Ksh 4,000",
    image: withBasePath("/images/package-1.png"),
    alt: "Hot air balloons floating at sunrise",
  },
  {
    title: "Hot air balloon ride",
    price: "Ksh 20,000",
    image: withBasePath("/images/package-2.png"),
    alt: "Colorful hot air balloons in a blue sky",
  },
  {
    title: "Hot air balloon ride",
    price: "Ksh 12,000",
    image: withBasePath("/images/package-3.png"),
    alt: "Hot air balloon over open plains",
  },
  {
    title: "Hot air balloon ride",
    price: "Ksh 6,000",
    image: withBasePath("/images/package-4.png"),
    alt: "Hot air balloons flying over rocky hills",
  },
];

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      {direction === "left" ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
    </svg>
  );
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`h-5 w-5 ${filled ? "fill-[#ffb31a] text-[#ffb31a]" : "fill-none text-[#cfd6df]"}`}
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="m10 1.5 2.5 5.1 5.6.8-4 3.9.9 5.5-5-2.6-5 2.6.9-5.5-4-3.9 5.6-.8L10 1.5Z" />
    </svg>
  );
}

function ExperienceCard({ experience }: { experience: (typeof experiences)[number] }) {
  return (
    <article className="group rounded-[8px] border border-[#dfe5ec] bg-neutral-white p-3 text-[#101828] transition-all duration-300 hover:-translate-y-1 hover:border-[#b9c6d6] hover:shadow-xl">
      <div className="relative aspect-[1.32] overflow-hidden rounded-[6px] bg-greyscale-100">
        <Image
          src={experience.image}
          alt={experience.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-110 group-hover:saturate-125"
        />
        <div className="absolute inset-0 bg-neutral-black/0 transition-colors duration-500 group-hover:bg-neutral-black/15" />
      </div>
      <h3 className="mt-3 text-[16px] font-normal leading-[1.25] text-neutral-black">
        {experience.title}
      </h3>
      <div className="mt-2 flex items-center gap-1">
        {[0, 1, 2, 3, 4].map((star) => (
          <StarIcon key={star} filled={star < 3} />
        ))}
        <span className="ml-2 text-[16px] font-normal leading-none text-[#101828]">3.2</span>
      </div>
      <p className="mt-2 text-[16px] font-bold leading-[1.3] text-[#101828]">{experience.price}</p>
    </article>
  );
}

export function AfricanExperiencesSection() {
  return (
    <section className="bg-neutral-white px-6 py-16 text-neutral-black md:px-10 lg:px-12 lg:py-[86px]">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="flex items-center justify-between gap-5">
          <h2 className="text-[34px] font-bold leading-[1.2] text-neutral-black md:text-[36px]">
            Unforgettable African Experiences
          </h2>
          <div className="hidden items-center gap-3 sm:flex">
            <button
              type="button"
              aria-label="Previous experience"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f8fafc] text-[#111827] shadow-sm transition-colors hover:bg-[#edf2f7]"
            >
              <ChevronIcon direction="left" />
            </button>
            <button
              type="button"
              aria-label="Next experience"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f8fafc] text-[#111827] shadow-sm transition-colors hover:bg-[#edf2f7]"
            >
              <ChevronIcon direction="right" />
            </button>
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {experiences.map((experience) => (
            <ExperienceCard key={`${experience.title}-${experience.price}`} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  );
}
