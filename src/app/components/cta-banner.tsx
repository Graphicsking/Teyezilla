import Image from "next/image";
import { withBasePath } from "../lib/site-paths";

export function CtaBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-secondary px-6 py-16 text-neutral-white md:px-10 lg:px-12">
      <Image
        src={withBasePath("/images/hero-1.png")}
        alt="Travelers enjoying a sunny boat trip"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#1f648b]/75" />
      <div className="absolute -top-32 left-[28%] h-72 w-72 rounded-full border-[38px] border-neutral-white/10" />
      <div className="absolute -bottom-28 left-[18%] h-56 w-56 rounded-full bg-neutral-white/5" />

      <div className="relative mx-auto w-full max-w-[1200px]">
        <h2 className="max-w-[690px] text-[34px] font-bold leading-[1.32] text-neutral-white md:text-[36px]">
          Ready to go? Book your dream vacation today and save up to 30%!
        </h2>
        <a
          href="#featured"
          className="mt-9 inline-flex rounded-[4px] bg-[#009b72] px-4 py-3 text-[16px] font-normal leading-none text-neutral-white transition-colors hover:bg-[#10b981]"
        >
          See all activities
        </a>
      </div>
    </section>
  );
}
