import { BlurFade } from "@/components/ui/blur-fade";

import SectionReveal from "./SectionReveal";

/* ======================================================== */
/* SPONSORS                                                 */
/* ======================================================== */

const sponsors = [
  {
    name: "Talan",
    logo: "/sponsors/talan.png",
  },
  {
    name: "ODDO BHF",
    logo: "/sponsors/oddo-bhf.png",
  },
  {
    name: "STB Bank",
    logo: "/sponsors/stb-bank.png",
  },
  {
    name: "FNZ",
    logo: "/sponsors/fnz.png",
  },
  {
    name: "GOMYCODE",
    logo: "/sponsors/gomycode.png",
  },
  {
    name: "Pristine",
    logo: "/sponsors/pristine.png",
  },
  {
    name: "Orange",
    logo: "/sponsors/orange.png",
  },
  {
    name: "AccessNow",
    logo: "/sponsors/accessnow.png",
  },
  {
    name: "Infor",
    logo: "/sponsors/infor.png",
  },
  {
    name: "Linux Professional Institute",
    logo: "/sponsors/linux-professional-institute.png",
  },
  {
    name: "Tritux",
    logo: "/sponsors/tritux.png",
  },
  {
    name: "FIS",
    logo: "/sponsors/fis.png",
  },
  {
    name: "DataVora",
    logo: "/sponsors/datavora.png",
  },
  {
    name: "CNI",
    logo: "/sponsors/cni.png",
  },
  {
    name: "BMABIT",
    logo: "/sponsors/bmabit.png",
  },
  {
    name: "Maghreb",
    logo: "/sponsors/maghreb.png",
  },
];

/* ======================================================== */
/* SPONSOR CARD                                             */
/* ======================================================== */

// The light tile and `mix-blend-multiply` hide the white background that most
// of the logo files have.
const SponsorCard = ({ sponsor }) => (
  <article className="flex h-24 items-center justify-center rounded-[1.15rem] border border-[#122150]/10 bg-white transition-transform duration-300 hover:-translate-y-1 dark:border-transparent dark:bg-[#E8EEF2] sm:h-32 sm:rounded-[1.35rem] lg:h-[150px] lg:rounded-[1.6rem]">
    <img
      src={sponsor.logo}
      alt={`${sponsor.name} logo`}
      loading="lazy"
      draggable="false"
      className="max-h-[62%] max-w-[72%] select-none object-contain mix-blend-multiply"
    />
  </article>
);

/* ======================================================== */
/* SPONSORS SECTION                                         */
/* ======================================================== */

const SponsorsSection = () => {
  return (
    <section
      id="sponsors"
      className="
        relative
        isolate

        overflow-x-clip

        bg-transparent

        py-14

        text-[#122150]

        dark:text-white

        sm:py-20

        lg:py-24
      "
    >
      <SectionReveal>
        <div
          className="
            relative
            z-10

            mx-auto

            max-w-7xl

            px-4

            sm:px-8

            lg:px-12
          "
        >
          {/* ================================================= */}
          {/* BADGE                                            */}
          {/* ================================================= */}

          <BlurFade
            delay={0.04}
            inView
          >
</BlurFade>

          {/* ================================================= */}
          {/* HEADING                                          */}
          {/* ================================================= */}

          <div
            className="
              mx-auto

              mt-6

              max-w-3xl

              text-center

              sm:mt-9
            "
          >
            <BlurFade
              delay={0.08}
              inView
            >
              <h2
                className="
                  text-[2rem]
                  font-semibold

                  leading-[1.08]

                  tracking-[-0.045em]

                  sm:text-5xl

                  lg:text-[3.6rem]
                "
              >
                They trusted

                <span
                  className="
                    text-brand
                  "
                >
                  {" "}
                  OSSEC.
                </span>
              </h2>
            </BlurFade>

            <BlurFade
              delay={0.12}
              inView
            >
              <p
                className="
                  mx-auto

                  mt-4

                  max-w-[340px]

                  text-[13px]
                  leading-6

                  text-[#122150]/70

                  dark:text-white/65

                  sm:mt-6
                  sm:max-w-2xl
                  sm:text-base
                  sm:leading-8

                  lg:text-lg
                  lg:leading-9
                "
              >
                Organizations that have
                supported TuniHack and OSSEC
                across previous editions,
                helping our community learn,
                build and innovate.
              </p>
            </BlurFade>
          </div>

          {/* ================================================= */}
          {/* LOGOS                                            */}
          {/* ================================================= */}

          <div
            className="
              mt-9

              grid
              grid-cols-2

              gap-2.5

              sm:mt-12
              sm:grid-cols-3
              sm:gap-3.5

              lg:mt-14
              lg:grid-cols-4
              lg:gap-5
            "
          >
            {sponsors.map(
              (
                sponsor,
                index,
              ) => (
                <BlurFade
                  key={
                    sponsor.name
                  }
                  delay={
                    0.025 *
                    Math.min(
                      index,
                      8,
                    )
                  }
                  inView
                  className="
                    h-full
                  "
                >
                  <SponsorCard
                    sponsor={
                      sponsor
                    }
                  />
                </BlurFade>
              ),
            )}
          </div>

          {/* ================================================= */}
          {/* HISTORICAL NOTE                                  */}
          {/* ================================================= */}

          <BlurFade
            delay={0.18}
            inView
          >
            <p
              className="
                mx-auto

                mt-7

                max-w-[330px]

                text-center

                text-[12px]
                leading-5

                text-[#122150]/70

                dark:text-white/65

                sm:mt-8
                sm:max-w-2xl
                sm:text-xs
                sm:leading-6
              "
            >
              Featured organizations are
              drawn from previous OSSEC and
              TuniHack editions and do not
              necessarily represent current
              sponsorships.
            </p>
          </BlurFade>
        </div>
      </SectionReveal>
    </section>
  );
};

export default SponsorsSection;