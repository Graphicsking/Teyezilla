import Image from "next/image";
import { withBasePath } from "../lib/site-paths";

const destinationLinks = [
  "Beach Getaways",
  "Bush Safaris",
  "Weekend Getaways",
  "Luxury Travel",
  "Corporate Travel",
];

const serviceLinks = [
  "Flight & Hotel Bookings",
  "Visa Assistance & Travel Insurance",
  "Cultural & Agricultural Tours",
  "Medical Tourism & Pilgrimages",
  "Car Hire & Transfers",
];

const offerLinks = [
  "Featured High-Commission Hotels",
  "Limited-Time Offers & Discounts",
  "Loyalty Program",
  "Referral Discounts",
];

function SocialIcon({ type }: { type: "linkedin" | "instagram" | "pinterest" }) {
  const shared = "h-4 w-4";

  if (type === "linkedin") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={shared} fill="currentColor">
        <path d="M6.9 8.8H3.6V20h3.3V8.8ZM5.2 7.3c1.1 0 1.8-.7 1.8-1.7S6.3 4 5.2 4 3.4 4.7 3.4 5.6s.7 1.7 1.8 1.7ZM20.6 20v-6.3c0-3.4-1.8-5-4.2-5-1.9 0-2.8 1.1-3.3 1.8V8.8H9.8V20h3.3v-6.2c0-1.6.3-3.2 2.3-3.2s2 1.8 2 3.3V20h3.2Z" />
      </svg>
    );
  }

  if (type === "instagram") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={shared} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <circle cx="12" cy="12" r="3.5" />
        <path d="M17.5 6.8h.1" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={shared} fill="currentColor">
      <path d="M12.2 3.5c-4.7 0-7.1 3.4-7.1 6.3 0 1.8.7 3.4 2.1 4 .2.1.4 0 .5-.2l.2-.9c.1-.3 0-.4-.2-.7-.4-.5-.7-1.2-.7-2.1 0-2.6 1.9-4.9 5-4.9 2.7 0 4.2 1.7 4.2 3.9 0 2.9-1.3 5.3-3.2 5.3-1 0-1.8-.9-1.6-1.9.3-1.2.8-2.5.8-3.4 0-.8-.4-1.4-1.3-1.4-1 0-1.8 1-1.8 2.4 0 .9.3 1.5.3 1.5l-1.2 5c-.4 1.5-.1 3.4 0 3.6 0 .1.2.1.3.1.1-.2 1.7-2.1 2.2-3.6l.6-2.2c.4.8 1.5 1.4 2.6 1.4 3.4 0 5.7-3.1 5.7-7.2 0-3.1-2.7-6-6.8-6Z" />
    </svg>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h2 className="text-[14px] font-bold uppercase leading-[1.4] text-[#00a884]">
        {title}
      </h2>
      <ul className="mt-6 space-y-4 text-[15px] font-normal leading-[1.35] text-neutral-white">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="transition-colors hover:text-[#00a884]">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="text-neutral-white">
      <div className="bg-[#12363f] px-6 py-16 md:px-10 lg:px-12">
        <div className="mx-auto grid w-full max-w-[1200px] gap-10 md:grid-cols-[1.1fr_1fr_1fr_1fr]">
          <div>
            <Image
              src={withBasePath("/images/logo.png")}
              alt="Teyezilla Adventures"
              width={89}
              height={82}
              className="h-[82px] w-[89px] object-contain"
            />
            <p className="mt-6 max-w-[270px] text-[15px] font-normal leading-[1.4]">
              Lorem ipsum dolor sit amet consectetur. Imperdiet nullam mattis massa
              velit orci sem. Eget lorem.
            </p>
          </div>

          <FooterColumn title="Destinations & Hotel Bookings" links={destinationLinks} />
          <FooterColumn title="Our Services" links={serviceLinks} />
          <FooterColumn title="Special Offers & Deals" links={offerLinks} />
        </div>
      </div>

      <div className="bg-[#111a26] px-6 py-7 md:px-10 lg:px-12">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 text-[13px] leading-[1.4] md:flex-row md:items-center md:justify-between">
          <p>Copyright @2026. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            {(["linkedin", "instagram", "pinterest"] as const).map((icon) => (
              <a
                key={icon}
                href="#"
                aria-label={icon}
                className="text-neutral-white transition-colors hover:text-[#00a884]"
              >
                <SocialIcon type={icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
