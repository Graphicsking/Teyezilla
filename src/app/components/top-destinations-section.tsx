import Image from "next/image";
import { withBasePath } from "../lib/site-paths";

const destinations = [
  {
    rank: 1,
    name: "Lake Nakuru",
    visits: "96 visits",
    image: withBasePath("/images/hero-2.png"),
    alt: "Rhinos grazing in open grassland near Lake Nakuru",
  },
  {
    rank: 2,
    name: "Lake Naivasha",
    visits: "96 visits",
    image: withBasePath("/images/hero-1.png"),
    alt: "Travelers relaxing on a boat trip",
  },
  {
    rank: 3,
    name: "Mombasa",
    visits: "96 visits",
    image: withBasePath("/images/hero-3.png"),
    alt: "Luxury coastal resort overlooking hills",
  },
  {
    rank: 3,
    name: "Mombasa",
    visits: "96 visits",
    image: withBasePath("/images/hero-4.png"),
    alt: "Mountain campsite at sunset",
  },
];

function DestinationCard({
  destination,
}: {
  destination: (typeof destinations)[number];
}) {
  return (
    <article className="group relative min-h-[254px] overflow-hidden rounded-[4px] bg-secondary transition-transform duration-300 hover:-translate-y-1">
      <Image
        src={destination.image}
        alt={destination.alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
        className="object-cover transition duration-500 group-hover:scale-110 group-hover:saturate-125"
      />
      <div className="absolute inset-0 bg-[#12394a]/45 transition-colors duration-500 group-hover:bg-[#12394a]/30" />

      <div className="absolute left-5 top-5">
        <h3 className="rounded-[4px] bg-[#111c2b] px-6 py-3 text-[20px] font-bold leading-[1.25] text-neutral-white">
          {destination.rank}. {destination.name}
        </h3>
        <p className="w-fit rounded-b-[4px] bg-neutral-white px-4 py-3 text-[16px] font-normal leading-none text-[#111827]">
          {destination.visits}
        </p>
      </div>
    </article>
  );
}

export function TopDestinationsSection() {
  return (
    <section className="bg-[#ecf2ff] px-6 py-16 text-neutral-black md:px-10 lg:px-12 lg:py-[86px]">
      <div className="mx-auto w-full max-w-[1200px]">
        <h2 className="text-center text-[34px] font-bold leading-[1.2] text-neutral-black md:text-[36px]">
          Top Destinations
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {destinations.map((destination, index) => (
            <DestinationCard
              key={`${destination.name}-${destination.rank}-${index}`}
              destination={destination}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
