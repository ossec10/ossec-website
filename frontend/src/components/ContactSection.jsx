import { Link } from "react-router-dom";

import { footerLinks, joinUrl, socialLinks } from "../data/site";
import { primaryButton } from "./buttonStyles";
import SocialLinks from "./SocialLinks";
import SocialMediaBeam from "./SocialMediaBeam";
import SectionReveal from "./SectionReveal";
//
const ContactSection = () => {
  return (
    <section
      id="contact"
      className="
        relative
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

            mx-auto

            max-w-7xl

            px-4

            sm:px-8

            lg:px-12
          "
        >
          {/* ================================================= */}
          {/* INTRO                                             */}
          {/* ================================================= */}

          <div
            className="
              mx-auto

              mb-8

              max-w-3xl

              text-center

              sm:mb-12

              lg:mb-14
            "
          >
            {/* Badge */}
{/* Heading */}
            <h2
              className="
                mx-auto

                mt-5

                max-w-[350px]

                text-[2rem]
                font-semibold

                leading-[1.08]

                tracking-[-0.045em]

                sm:mt-6
                sm:max-w-3xl
                sm:text-5xl

                lg:text-6xl
              "
            >
              Stay connected with

              <span
                className="
                  block

                  text-brand
                "
              >
                the OSSEC community.
              </span>
            </h2>

            {/* Description */}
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
              "
            >
              Follow our activities,
              announcements, workshops and
              upcoming cybersecurity events
              across our social media
              platforms.
            </p>

            <div className="mt-7 flex flex-col items-center gap-4 sm:mt-8">
              <p className="text-lg font-semibold tracking-[-0.02em]">
                Want to join OSSEC?
              </p>

              <a
                href={joinUrl || socialLinks.instagram.href}
                target="_blank"
                rel="noreferrer"
                className={`${primaryButton} min-h-12 px-7 text-base`}
              >
                {joinUrl ? "Fill in the join form" : "Message us on Instagram"}
              </a>
            </div>
          </div>

          {/* ================================================= */}
          {/* SOCIAL MEDIA BEAM                                 */}
          {/* ================================================= */}

          {/* PHONE */}

          <SocialLinks className="border-b-0 sm:hidden" />

          {/* TABLET + DESKTOP */}
          <div
            className="
              hidden

              sm:block
            "
          >
            <SocialMediaBeam />
          </div>

          {/* ================================================= */}
          {/* FOOTER                                            */}
          {/* ================================================= */}

          <div
            className="
              mx-auto

              mt-8
              max-w-4xl

              border-t
              border-[#122150]/10

              pt-5

              text-center

              dark:border-white/10

              sm:mt-12
              sm:pt-7

              lg:mt-14
              lg:pt-8
            "
          >
            <nav aria-label="Footer" className="mb-6">
              <ul className="flex flex-wrap justify-center gap-x-6">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <p
              className="
                text-[12px]
                leading-5

                text-[#122150]/70

                dark:text-white/65

                sm:text-sm
                sm:leading-7
              "
            >
              Open Source Software ENSI Club
              · OSSEC
            </p>

            <p
              className="
                mt-2

                text-[12px]
                font-medium

                uppercase

                tracking-[0.2em]

                text-brand

                sm:text-xs
                sm:tracking-[0.16em]
              "
            >
              Dare To Share
            </p>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
};

export default ContactSection;