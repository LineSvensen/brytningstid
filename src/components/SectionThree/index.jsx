import bg3 from "../../assets/mob-bg-3.webp";
import bg3Desktop from "../../assets/bg-03.webp";
import DirSec from "../DirectorSection";
import ContactSec from "../ContactSection";
import { SponsSec } from "../Sponsors";
import stuff from "../../assets/stuff.webp";

export default function SecThree() {
  return (
    <>
      <section
        className="relative min-h-dvh flex items-center justify-center mt-[-1px]"
        style={{ clipPath: "inset(0)" }}
      >
        {/* PARALLAX BACKGROUND */}
        <div
          className="
            fixed inset-0 -z-10
            bg-bottom bg-contain bg-no-repeat
            bg-position-[center_bottom_60px]
            sm:bg-cover sm:bg-position-[center_bottom_0px]
            max-sm:bg-[image:var(--mobile-bg)]
            sm:bg-[image:var(--desktop-bg)]
          "
          style={{
            "--mobile-bg": `url(${bg3})`,
            "--desktop-bg": `url(${bg3Desktop})`,
          }}
        />

        {/* MOBILE FOREGROUND */}
        <img
          src={stuff}
          alt=""
          className="sm:hidden mt-100 mb-100 w-100 h-100 object-fill z-0"
        />

        <h2 className="text-egg text-5xl font-bold"></h2>

        {/* FADE FRA TRAILER-SEKSJONEN */}
        <div className="absolute top-0 left-0 z-20 w-full h-30 bg-linear-to-t from-transparent to-space-blue pointer-events-none" />
        <div className="absolute top-0 left-0 z-20 w-full h-60 bg-linear-to-t from-transparent to-space-blue pointer-events-none" />
        <div className="absolute top-0 left-0 z-20 w-full h-100 bg-linear-to-t from-transparent to-space-blue  pointer-events-none" />
      </section>

      {/* DIRECTOR */}
      <section className="pt-8 lg:pt-0 bg-olive-200 text-black flex flex-col items-center justify-center">
        <DirSec />
      </section>

      {/* SPONSORS */}
      <section>
        <SponsSec />
      </section>

      {/* CONTACT */}
      <section className="min-h-75 bg-olive-100 text-black flex flex-col items-center justify-center">
        <ContactSec />
      </section>
    </>
  );
}
