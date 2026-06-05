import Image from "next/image";
import { withBasePath } from "../lib/site-paths";

const tabs = [
  { label: "Beach Gateaways", count: 10, icon: "beach", active: true },
  { label: "Bush Safaris", count: 2, icon: "tree" },
  { label: "Weekend Gateaways", count: 2, icon: "plane" },
  { label: "Luxury Travel", count: 2, icon: "bag" },
  { label: "Corporate Travel", count: 2, icon: "car" },
  { label: "View All Packages", count: 2, icon: "box" },
];

const packages = [
  {
    title: "Diani Vacation Stay",
    location: "Diani",
    image: withBasePath("/images/package-1.png"),
    alt: "Palm tree on a white beach in Diani",
  },
  {
    title: "Monaco Grand Prix",
    location: "Monaco",
    image: withBasePath("/images/package-2.png"),
    alt: "Formula race car speeding around a track",
  },
  {
    title: "Serengeti National Park",
    location: "Tanzania",
    image: withBasePath("/images/package-3.png"),
    alt: "Large herds crossing the Serengeti plains",
  },
  {
    title: "Diani Vacation Stay",
    location: "Diani",
    image: withBasePath("/images/package-4.png"),
    alt: "Luxury resort pool at dusk",
  },
  {
    title: "Monaco Grand Prix",
    location: "Monaco",
    image: withBasePath("/images/package-5.png"),
    alt: "Antelope silhouetted against a vivid sunset",
  },
  {
    title: "Serengeti National Park",
    location: "Tanzania",
    image: withBasePath("/images/package-6.png"),
    alt: "People watching a colorful concert stage",
  },
];

function TabIcon({ type }: { type: string }) {
  const shared = "h-5 w-5";

  switch (type) {
    case "beach":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={shared}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        >
          <path d="M4 19h16" />
          <path d="M7 16c2.5-5.5 5.5-8.5 10-10" />
          <path d="M9 8c2.2-.7 4.8.2 6.1 2.2" />
          <path d="M11.8 5.8c2.2.1 4.4 1.5 5.5 3.7" />
          <path d="M8 13h4" />
          <path d="M6 11h2" />
        </svg>
      );
    case "tree":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={shared}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        >
          <path d="M12 3 4 14h16L12 3Z" />
          <path d="M12 14v7" />
          <path d="M8 21h8" />
        </svg>
      );
    case "plane":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={shared}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        >
          <path d="m3 12 18-8-8 18-2-7-8-3Z" />
          <path d="m11 15 4-4" />
        </svg>
      );
    case "bag":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={shared}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        >
          <path d="M6 8h12l1 11H5L6 8Z" />
          <path d="M9 8a3 3 0 0 1 6 0" />
          <path d="M8 13h8" />
        </svg>
      );
    case "car":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={shared}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        >
          <path d="M4 13h16l-2-5H6l-2 5Z" />
          <path d="M5 13v5" />
          <path d="M19 13v5" />
          <circle cx="7.5" cy="18" r="1.5" />
          <circle cx="16.5" cy="18" r="1.5" />
        </svg>
      );
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={shared}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        >
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="m4 7.5 8 4.5 8-4.5" />
          <path d="M12 12v9" />
        </svg>
      );
  }
}

function ClockIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.2"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.2"
    >
      <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

function PackageCard({
  item,
}: {
  item: (typeof packages)[number];
}) {
  return (
    <article className="group relative min-h-[440px] overflow-hidden rounded-[4px] bg-secondary text-neutral-white shadow-sm">
      <Image
        src={item.image}
        alt={item.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#255f82]/95 via-[#255f82]/40 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6">
        <div className="flex items-center justify-between gap-4 text-[14px] font-medium leading-[1.4]">
          <span className="inline-flex items-center gap-2">
            <ClockIcon />
            8 Days 7 Nights
          </span>
          <span className="inline-flex items-center gap-2">
            <PinIcon />
            {item.location}
          </span>
        </div>

        <div>
          <h3 className="text-[30px] font-normal leading-[1.18]">{item.title}</h3>
          <p className="mt-4 text-[14px] font-normal leading-[1.4]">
            Lorem ipsum dolor sit amet consectetur. Rutrum penatibus elit cursus
            consectetur sit id pellentesque cras sit. Sed orci integer nisi
            egestas consectetur.
          </p>
        </div>

        <div className="flex items-end justify-between gap-5">
          <a
            href="#"
            className="rounded-lg bg-neutral-white px-5 py-3 text-[16px] font-medium leading-[1.4] text-neutral-black transition-colors hover:bg-[#10b981] hover:text-neutral-white"
          >
            View Details
          </a>
          <p className="text-[14px] leading-[1.4]">
            From
            <span className="block text-[18px] font-bold leading-[1.4]">
              KES 90,000
            </span>
          </p>
        </div>
      </div>
    </article>
  );
}

export function PackagesSection() {
  return (
    <section
      id="featured"
      className="bg-neutral-zircon px-6 py-16 text-greyscale-900 md:px-10 lg:px-12"
      aria-labelledby="packages-heading"
    >
      <div className="mx-auto w-full max-w-[1260px]">
        <div className="mx-auto max-w-[760px] text-center">
          <h2
            id="packages-heading"
            className="text-[36px] font-bold leading-[1.2] text-neutral-black"
          >
            Top Experiences
          </h2>
          <p className="mt-5 text-[16px] font-normal leading-[1.35] text-neutral-black">
            Lorem ipsum dolor sit amet consectetur. Interdum urna pretium
            faucibus in tristique sit. Est ac sem a ut nam ut nec arcu. Ornare
            tempus quam consectetur risus at aliquam. Proin eget lorem sit semper
            morbi enim. Rhoncus in risus cras quis potenti quis turpis nec nibh.
          </p>
        </div>

        <div className="mt-8 flex gap-8 overflow-x-auto pb-2" aria-label="Package categories">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              type="button"
              className={`group relative flex shrink-0 items-center gap-2 pb-3 text-[16px] font-medium leading-[1.4] transition-colors ${
                tab.active
                  ? "text-greyscale-900"
                  : "text-greyscale-500 hover:text-greyscale-900"
              }`}
            >
              <TabIcon type={tab.icon} />
              <span>{tab.label}</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[12px] font-bold leading-none ${
                  tab.active
                    ? "bg-greyscale-900 text-neutral-white"
                    : "bg-greyscale-500 text-neutral-white group-hover:bg-greyscale-900"
                }`}
              >
                {tab.count}
              </span>
              <span
                className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-greyscale-900 transition-transform ${
                  tab.active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((item) => (
            <PackageCard key={`${item.title}-${item.image}`} item={item} />
          ))}
        </div>

        <nav
          className="mt-10 flex items-center justify-center gap-2"
          aria-label="Packages pagination"
        >
          {["<<", "<", "1", "2", "3", "...", "10", ">", ">>"].map((item) => (
            <a
              key={item}
              href="#"
              aria-current={item === "1" ? "page" : undefined}
              className={`flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-[14px] font-medium leading-none transition-colors ${
                item === "1"
                  ? "bg-[#0f9f78] text-neutral-white hover:bg-[#10b981]"
                  : "bg-neutral-white text-neutral-black hover:bg-[#10b981] hover:text-neutral-white"
              }`}
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
