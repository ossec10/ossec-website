import {
  useEffect,
  useRef,
  useState,
} from "react";

import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { getEventStatus, groupEvents } from "../data/events";
import EventActions from "./EventActions";
import EventLogoImage from "./EventLogoImage";

/* ======================================================== */
/* HELPERS                                                  */
/* ======================================================== */

const clamp01 = (value) =>
  Math.min(1, Math.max(0, value));

const getEventSlug = (event) => {
  return (
    event.slug ||
    event.id ||
    event.title
      ?.toLowerCase()
      .replaceAll(" ", "-")
  );
};

const isTuniHackEvent = (event) => {
  const slug =
    getEventSlug(event)?.toLowerCase();

  return (
    slug === "tunihack" ||
    event.title
      ?.toLowerCase()
      .includes("tunihack")
  );
};

/* ======================================================== */
/* EVENT LABELS                                             */
/* ======================================================== */

// Events without their own page are shown as plain cards.
const hasNoPage = (event) => !event.link;

const statusLabels = {
  upcoming: "Upcoming",
  ongoing: "Happening now",
  past: "Past event",
};

// The bottom row of every event card.
const EventFooter = ({ event, className = "" }) => {
  const status = getEventStatus(event);

  if (!hasNoPage(event)) {
    return (
      <div className={`flex min-h-11 items-center gap-4 ${className}`}>
        <span className="text-sm font-semibold text-[#122150] dark:text-white">
          Discover the event
        </span>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#122150] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#2A7999] dark:bg-[#2A7999]">
          <ArrowUpRight size={19} aria-hidden="true" />
        </span>
      </div>
    );
  }

  if (status === "upcoming") {
    return <EventActions event={event} className={className} />;
  }

  return (
    <p
      className={`flex min-h-11 items-center text-sm font-medium text-[#122150]/70 dark:text-white/65 ${className}`}
    >
      {statusLabels[status]}
    </p>
  );
};

/* ======================================================== */
/* CARD WRAPPER                                             */
/* ======================================================== */

// Events with a page are one big link. The others are plain cards.
const EventCardShell = ({
  event,
  className,
  style,
  children,
}) => {
  if (hasNoPage(event)) {
    return (
      <div
        className={`penguin-cursor ${className}`}
        style={style}
      >
        {children}
      </div>
    );
  }

  return (
    <Link
      to={`/${getEventSlug(event)}`}
      className={`penguin-cursor ${className}`}
      style={style}
    >
      {children}
    </Link>
  );
};

/* ======================================================== */
/* SCROLL-LINKED CARD PROGRESS                              */
/* ======================================================== */

const useEventScrollProgress = () => {
  const elementRef = useRef(null);

  const [progress, setProgress] =
    useState(0);

  useEffect(() => {
    let frameId = null;

    const updateProgress = () => {
      const element =
        elementRef.current;

      if (!element) {
        return;
      }

      const reduceMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

      if (reduceMotion) {
        setProgress(1);
        return;
      }

      const rect =
        element.getBoundingClientRect();

      const start =
        window.innerHeight * 0.92;

      const end =
        window.innerHeight * 0.48;

      const value =
        (start - rect.top) /
        (start - end);

      setProgress(
        clamp01(value),
      );
    };

    const handleScroll = () => {
      if (frameId !== null) {
        return;
      }

      frameId =
        window.requestAnimationFrame(
          () => {
            updateProgress();
            frameId = null;
          },
        );
    };

    updateProgress();

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      },
    );

    window.addEventListener(
      "resize",
      handleScroll,
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll,
      );

      window.removeEventListener(
        "resize",
        handleScroll,
      );

      if (frameId !== null) {
        window.cancelAnimationFrame(
          frameId,
        );
      }
    };
  }, []);

  return [
    elementRef,
    progress,
  ];
};

/* ======================================================== */
/* MOBILE TIMELINE PROGRESS                                 */
/* ======================================================== */

const useTimelineProgress = () => {
  const timelineRef = useRef(null);

  const [progress, setProgress] =
    useState(0);

  useEffect(() => {
    let frameId = null;

    const updateProgress = () => {
      const timeline =
        timelineRef.current;

      if (!timeline) {
        return;
      }

      const rect =
        timeline.getBoundingClientRect();

      const start =
        window.innerHeight * 0.68;

      const distance =
        Math.max(
          rect.height -
            window.innerHeight * 0.32,
          1,
        );

      const value =
        (start - rect.top) /
        distance;

      setProgress(
        clamp01(value),
      );
    };

    const handleScroll = () => {
      if (frameId !== null) {
        return;
      }

      frameId =
        window.requestAnimationFrame(
          () => {
            updateProgress();
            frameId = null;
          },
        );
    };

    updateProgress();

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      },
    );

    window.addEventListener(
      "resize",
      handleScroll,
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll,
      );

      window.removeEventListener(
        "resize",
        handleScroll,
      );

      if (frameId !== null) {
        window.cancelAnimationFrame(
          frameId,
        );
      }
    };
  }, []);

  return [
    timelineRef,
    progress,
  ];
};

/* ======================================================== */
/* LOGO                                                     */
/* ======================================================== */

// A logo that is taller than wide needs more height to look as big as the rest.
const EventLogo = ({ event }) => (
  <EventLogoImage
    event={event}
    className={`w-auto max-w-[220px] shrink-0 select-none self-start object-contain object-left ${
      event.tallLogo ? "h-32 lg:h-40" : "h-20 lg:h-28"
    }`}
  />
);

/* ======================================================== */
/* TAGS                                                     */
/* ======================================================== */

const EventTags = ({
  event,
  mobile = false,
}) => {
  const tags = event.tags || [];

  const visibleTags = mobile
    ? tags.slice(0, 2)
    : tags.slice(0, 3);

  return (
    <div
      className="
        flex
        flex-wrap
        gap-2
      "
    >
      {visibleTags.map((tag) => (
        <span
          key={tag}
          className="
            rounded-full

            border
            border-[#122150]/8

            bg-[#122150]/[0.035]

            px-2.5
            py-1.5

            text-[12px]
            font-semibold

            uppercase

            tracking-[0.11em]

            text-[#122150]/70

            dark:border-white/10
            dark:bg-white/[0.05]
            dark:text-white/65

            sm:px-3
            sm:text-[12px]
          "
        >
          {tag}
        </span>
      ))}
    </div>
  );
};

/* ======================================================== */
/* MOBILE EVENT CARD                                        */
/* ======================================================== */

const MobileEventCard = ({
  event,
}) => {
  const [
    cardRef,
    progress,
  ] = useEventScrollProgress();

  const featured =
    isTuniHackEvent(event);

  const noPage =
    hasNoPage(event);

  const opacity =
    0.55 +
    progress * 0.45;

  const translateY =
    18 * (1 - progress);

  return (
    <article
      ref={cardRef}
      className="
        relative
        pl-9
      "
    >
      {/* Timeline point */}

      <div
        className="
          absolute

          left-[1px]
          top-[3px]

          z-20

          flex
          size-3

          items-center
          justify-center

          rounded-full

          border-2
          border-[#2A7999]

          bg-[#080D1A]
        "
      >
        <span
          className="
            size-1
            rounded-full
            bg-[#2A7999]
          "
        />
      </div>

      {/* Date */}

      <p
        className="
          mb-3

          text-[12px]
          font-semibold

          uppercase

          tracking-[0.18em]

          text-brand
        "
      >
        {event.date}
      </p>

      {/* Card */}

      <EventCardShell
        event={event}
        style={{
          opacity,
          transform: `translate3d(0, ${translateY}px, 0)`,
        }}
        className={`
          group
          relative

          flex
          min-h-[310px]

          w-full
          flex-col

          overflow-hidden

          rounded-[1.6rem]

          border

          bg-white/70

          p-5

          shadow-[0_14px_40px_rgba(18,33,80,0.07)]

          backdrop-blur-xl

          will-change-transform

          dark:bg-white/[0.04]

          ${
            noPage
              ? "cursor-default"
              : "active:scale-[0.985]"
          }

          ${
            featured
              ? `
                border-[#2A7999]/40
                shadow-[0_16px_48px_rgba(42,121,153,0.12)]
              `
              : `
                border-[#122150]/10
                dark:border-white/10
              `
          }
        `}
      >
        {/* Glow */}

        <div
          className="
            pointer-events-none

            absolute

            -right-16
            -top-16

            size-48

            rounded-full

            opacity-15

            blur-3xl
          "
          style={{
            backgroundColor:
              event.accent ||
              "#2A7999",
          }}
        />

        {/* Grid */}

        <div
          className="
            pointer-events-none

            absolute
            inset-0

            opacity-[0.025]

            [background-image:linear-gradient(#122150_1px,transparent_1px),linear-gradient(90deg,#122150_1px,transparent_1px)]

            [background-size:28px_28px]

            dark:opacity-[0.04]

            dark:[background-image:linear-gradient(#ffffff_1px,transparent_1px),linear-gradient(90deg,#ffffff_1px,transparent_1px)]
          "
        />

        <div
          className="
            relative
            z-10

            flex
            h-full

            flex-1
            flex-col
          "
        >
          {/* Logo */}

          <EventLogo event={event} />

          {/* Content */}

          <div className="mt-5">
            <h3
              className="
                text-[1.4rem]
                font-semibold

                leading-tight

                tracking-[-0.035em]

                text-[#122150]

                dark:text-white
              "
            >
              {event.title}
            </h3>

            <p
              className="
                mt-3

                text-[13px]
                leading-6

                text-[#122150]/70

                dark:text-white/65
              "
            >
              {
                event.shortDescription
              }
            </p>
          </div>

          {/* Footer */}

          <div
            className="
              mt-auto
              pt-5
            "
          >
            <EventTags
              event={event}
              mobile
            />

            <div className="mt-5 border-t border-[#122150]/8 pt-4 dark:border-white/10">
              <EventFooter event={event} className="justify-between" />
            </div>
          </div>
        </div>
      </EventCardShell>
    </article>
  );
};

/* ======================================================== */
/* MOBILE EVENT TIMELINE                                    */
/* ======================================================== */

const MobileEventsTimeline = () => {
  const [
    timelineRef,
    timelineProgress,
  ] = useTimelineProgress();

  const { coming, past } = groupEvents();

  return (
    <div
      ref={timelineRef}
      className="
        relative
        mt-10

        lg:hidden
      "
    >
      {/* Timeline background */}

      <div
        className="
          absolute

          bottom-5
          left-[6px]
          top-2

          w-px

          bg-[#122150]/10

          dark:bg-white/10
        "
      />

      {/* Timeline progress */}

      <div
        className="
          absolute

          bottom-5
          left-[6px]
          top-2

          w-px

          origin-top

          bg-[#2A7999]

          will-change-transform
        "
        style={{
          transform: `scaleY(${timelineProgress})`,
        }}
      />

      <div className="space-y-8">
        {coming.map((event) => (
          <MobileEventCard key={event.id} event={event} />
        ))}

        {past.length > 0 && (
          <h3 className="pl-9 pt-3 text-2xl font-semibold tracking-[-0.035em]">
            Past events
          </h3>
        )}

        {past.map((event) => (
          <MobileEventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};

/* ======================================================== */
/* DESKTOP COMPACT EVENT                                    */
/* ======================================================== */

const DesktopCompactEvent = ({
  event,
}) => {
  const [
    cardRef,
    progress,
  ] = useEventScrollProgress();

  const noPage =
    hasNoPage(event);

  const opacity =
    0.45 +
    progress * 0.55;

  const translateY =
    30 * (1 - progress);

  const scale =
    0.97 +
    progress * 0.03;

  return (
    <div
      ref={cardRef}
      className="
        relative
        z-0

        h-full

        overflow-visible

        hover:z-50
        focus-within:z-50
      "
    >
      <EventCardShell
        event={event}
        style={{
          opacity,
          transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
        }}
        className={`
          group
          relative

          flex
          min-h-[390px]
          h-full

          w-full
          flex-col

          overflow-hidden

          rounded-[2rem]

          border
          border-[#122150]/10

          bg-white/75

          p-7

          text-left

          shadow-[0_18px_50px_rgba(18,33,80,0.07)]

          backdrop-blur-xl

          transition-[border-color,box-shadow]
          duration-500

          will-change-transform

          dark:border-white/10
          dark:bg-white/[0.04]

          ${
            noPage
              ? "cursor-default"
              : `
                hover:border-[#2A7999]/35

                hover:shadow-[0_28px_75px_rgba(42,121,153,0.15)]

                focus-visible:outline-none

                focus-visible:ring-4
                focus-visible:ring-[#2A7999]/25
              `
          }
        `}
      >
        {/* Glow */}

        <div
          className={`
            pointer-events-none

            absolute

            -right-20
            -top-20

            size-60

            rounded-full

            opacity-15

            blur-3xl

            transition-transform
            duration-700

            ${
              noPage
                ? ""
                : "group-hover:scale-125"
            }
          `}
          style={{
            backgroundColor:
              event.accent ||
              "#2A7999",
          }}
        />

        {/* Grid */}

        <div
          className="
            pointer-events-none

            absolute
            inset-0

            opacity-[0.025]

            [background-image:linear-gradient(#122150_1px,transparent_1px),linear-gradient(90deg,#122150_1px,transparent_1px)]

            [background-size:32px_32px]

            dark:opacity-[0.04]

            dark:[background-image:linear-gradient(#ffffff_1px,transparent_1px),linear-gradient(90deg,#ffffff_1px,transparent_1px)]
          "
        />

        <div
          className="
            relative
            z-10

            flex
            h-full

            flex-1
            flex-col
          "
        >
          {/* Top */}

          <div
            className="
              flex

              items-start
              justify-between

              gap-5
            "
          >
            <EventLogo event={event} />

            <span
              className="
                inline-flex

                rounded-full

                border
                border-[#2A7999]/18

                bg-[#2A7999]/10

                px-3.5
                py-1.5

                text-[12px]
                font-semibold

                uppercase

                tracking-[0.16em]

                text-brand
              "
            >
              {event.date}
            </span>
          </div>

          {/* Text */}

          <div className="mt-9">
            <h3
              className="
                text-[2rem]
                font-semibold

                tracking-[-0.04em]

                text-[#122150]

                dark:text-white
              "
            >
              {event.title}
            </h3>

            <p
              className="
                mt-4

                max-w-lg

                text-[15px]
                leading-7

                text-[#122150]/70

                dark:text-white/65
              "
            >
              {
                event.shortDescription
              }
            </p>
          </div>

          {/* Footer */}

          <div
            className="
              mt-auto
              pt-7
            "
          >
            <EventTags
              event={event}
            />

            <div className="mt-6 border-t border-[#122150]/8 pt-5 dark:border-white/10">
              <EventFooter event={event} className="justify-between" />
            </div>
          </div>
        </div>
      </EventCardShell>
    </div>
  );
};

/* ======================================================== */
/* DESKTOP FEATURE EVENT                                    */
/* ======================================================== */

const DesktopFeatureEvent = ({
  event,
  reverse = false,
}) => {
  const [
    cardRef,
    progress,
  ] = useEventScrollProgress();

  const featured =
    isTuniHackEvent(event);

  const noPage =
    hasNoPage(event);

  const opacity =
    0.45 +
    progress * 0.55;

  const translateY =
    30 * (1 - progress);

  const scale =
    0.975 +
    progress * 0.025;

  const textParallax =
    20 * (1 - progress);

  const visualParallax =
    8 * (1 - progress);

  return (
    <div
      ref={cardRef}
      className="
        relative
        z-0

        overflow-visible

        hover:z-50
        focus-within:z-50
      "
    >
      <EventCardShell
        event={event}
        style={{
          opacity,
          transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
        }}
        className={`
          group
          relative

          block

          min-h-[440px]

          overflow-hidden

          rounded-[2.25rem]

          border

          bg-white/75

          p-8

          shadow-[0_22px_65px_rgba(18,33,80,0.08)]

          backdrop-blur-xl

          transition-[border-color,box-shadow]
          duration-500

          will-change-transform

          dark:bg-white/[0.04]

          ${
            noPage
              ? "cursor-default"
              : `
                hover:shadow-[0_32px_90px_rgba(42,121,153,0.14)]

                focus-visible:outline-none

                focus-visible:ring-4
                focus-visible:ring-[#2A7999]/25
              `
          }

          ${
            featured
              ? `
                border-[#2A7999]/35

                shadow-[0_26px_80px_rgba(42,121,153,0.12)]
              `
              : `
                border-[#122150]/10

                ${
                  noPage
                    ? ""
                    : "hover:border-[#2A7999]/30"
                }

                dark:border-white/10
              `
          }
        `}
      >
        {/* Ambient glow */}

        <div
          className={`
            pointer-events-none

            absolute

            -right-28
            -top-28

            size-[420px]

            rounded-full

            opacity-[0.14]

            blur-[100px]

            transition-transform
            duration-700

            ${
              noPage
                ? ""
                : "group-hover:scale-110"
            }
          `}
          style={{
            backgroundColor:
              event.accent ||
              "#2A7999",
          }}
        />

        <div
          className="
            pointer-events-none

            absolute

            -bottom-36
            -left-28

            size-[360px]

            rounded-full

            bg-[#2A7999]/[0.07]

            blur-[100px]
          "
        />

        {/* Grid */}

        <div
          className="
            pointer-events-none

            absolute
            inset-0

            opacity-[0.025]

            [background-image:linear-gradient(#122150_1px,transparent_1px),linear-gradient(90deg,#122150_1px,transparent_1px)]

            [background-size:38px_38px]

            dark:opacity-[0.04]

            dark:[background-image:linear-gradient(#ffffff_1px,transparent_1px),linear-gradient(90deg,#ffffff_1px,transparent_1px)]
          "
        />

        <div
          className="
            relative
            z-10

            grid

            min-h-[375px]

            grid-cols-[1.05fr_0.95fr]

            items-center

            gap-12
          "
        >
          {/* Text */}

          <div
            className={`
              ${
                reverse
                  ? "order-2"
                  : "order-1"
              }
            `}
            style={{
              transform: `translate3d(0, ${textParallax}px, 0)`,
            }}
          >
            <div
              className="
                flex
                items-center
                gap-4
              "
            >
              <span
                className="
                  inline-flex

                  rounded-full

                  border
                  border-[#2A7999]/20

                  bg-[#2A7999]/10

                  px-4
                  py-2

                  text-[12px]
                  font-semibold

                  uppercase

                  tracking-[0.17em]

                  text-brand
                "
              >
                {event.date}
              </span>

              {getEventStatus(event) === "past" ? (
                <span className="h-px w-10 bg-[#2A7999]/35" />
              ) : (
                <span className="text-sm font-semibold text-[#122150] dark:text-white">
                  {statusLabels[getEventStatus(event)]}
                </span>
              )}
            </div>

            <h3
              className="
                mt-7

                max-w-xl

                text-[2.75rem]
                font-semibold

                leading-[1.05]

                tracking-[-0.045em]

                text-[#122150]

                dark:text-white

                xl:text-5xl
              "
            >
              {event.title}
            </h3>

            <p
              className="
                mt-6

                max-w-xl

                text-base
                leading-8

                text-[#122150]/70

                dark:text-white/65

                xl:text-lg
              "
            >
              {
                event.shortDescription
              }
            </p>

            <div className="mt-7">
              <EventTags
                event={event}
              />
            </div>

            <EventFooter event={event} className="mt-10" />
          </div>

          {/* Visual */}

          <div
            className={`
              ${
                reverse
                  ? "order-1"
                  : "order-2"
              }
            `}
            style={{
              transform: `translate3d(0, ${visualParallax}px, 0)`,
            }}
          >
            <div
              className={`
                relative

                aspect-video

                overflow-hidden

                rounded-[1.8rem]

                border
                border-[#122150]/10

                bg-[#F8FBFC]/60

                shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]

                dark:border-white/10
                dark:bg-[#080D1A]/45
              `}
            >
              {event.poster ? (
                <img
                  src={event.poster}
                  alt={`${event.title} poster`}
                  loading="lazy"
                  draggable="false"
                  className="absolute inset-0 size-full select-none object-cover"
                />
              ) : (
                <>
                  <div
                    className="
                      pointer-events-none

                      absolute
                      inset-0

                      opacity-[0.035]

                      [background-image:linear-gradient(#122150_1px,transparent_1px),linear-gradient(90deg,#122150_1px,transparent_1px)]

                      [background-size:30px_30px]

                      dark:opacity-[0.05]

                      dark:[background-image:linear-gradient(#ffffff_1px,transparent_1px),linear-gradient(90deg,#ffffff_1px,transparent_1px)]
                    "
                  />

                  <div
                    className="
                      pointer-events-none

                      absolute

                      left-1/2
                      top-1/2

                      size-[260px]

                      -translate-x-1/2
                      -translate-y-1/2

                      rounded-full

                      opacity-15

                      blur-[75px]
                    "
                    style={{
                      backgroundColor:
                        event.accent ||
                        "#2A7999",
                    }}
                  />

                  <EventLogoImage
                    event={event}
                    className="absolute inset-0 m-auto h-[86%] w-auto max-w-[72%] select-none object-contain"
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </EventCardShell>
    </div>
  );
};

/* ======================================================== */
/* DESKTOP EVENTS                                           */
/* ======================================================== */

const DesktopEvents = () => {
  const { coming, past } = groupEvents();

  // Past events with a poster stay large. The others share a row.
  const large = past.filter((event) => event.poster);
  const small = past.filter((event) => !event.poster);

  return (
    <div className="mt-14 hidden lg:block">
      <div className="space-y-6">
        {coming.map((event, index) => (
          <DesktopFeatureEvent
            key={event.id}
            event={event}
            reverse={index % 2 === 1}
          />
        ))}
      </div>

      {past.length > 0 && (
        <>
          <h3 className="mb-7 mt-16 text-4xl font-semibold tracking-[-0.04em]">
            Past events
          </h3>

          <div className="space-y-6">
            {large.map((event, index) => (
              <DesktopFeatureEvent
                key={event.id}
                event={event}
                reverse={(coming.length + index) % 2 === 1}
              />
            ))}

            <div className="grid grid-cols-2 gap-6">
              {small.map((event) => (
                <DesktopCompactEvent key={event.id} event={event} />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

/* ======================================================== */
/* EVENTS SECTION                                           */
/* ======================================================== */

const EventsSection = () => {
  return (
    <section
      id="events"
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
      <div
        className="
          relative
          z-10

          mx-auto

          max-w-7xl

          px-5

          sm:px-8

          lg:px-12
        "
      >
        {/* ================================================= */}
        {/* BADGE                                            */}
        {/* ================================================= */}
{/* ================================================= */}
        {/* INTRO                                            */}
        {/* ================================================= */}

        <div
          className="
            grid

            items-start

            gap-5

            lg:grid-cols-[1.05fr_0.95fr]
            lg:items-end
            lg:gap-14
          "
        >
          <div>
            <h2
              className="
                mx-auto

                max-w-[350px]

                text-center

                text-[2rem]
                font-semibold

                leading-[1.08]

                tracking-[-0.045em]

                sm:max-w-2xl
                sm:text-5xl

                lg:mx-0
                lg:text-left
                lg:text-[3.6rem]
              "
            >
              Learn, compete

              <span
                className="
                  block
                  text-brand
                "
              >
                and build through
                experience.
              </span>
            </h2>
          </div>

          <div
            className="
              mx-auto

              max-w-[350px]

              lg:mx-0
              lg:max-w-xl
              lg:justify-self-end
              lg:pb-1
            "
          >
            <p
              className="
                text-center

                text-sm
                leading-6

                text-[#122150]/70

                dark:text-white/65
                sm:text-base
                sm:leading-8

                lg:text-left
                lg:text-lg
                lg:leading-9
              "
            >
              From Linux workshops to
              hackathons and CTF
              competitions, discover the
              experiences that shape the
              OSSEC community.
            </p>
          </div>
        </div>

        {/* ================================================= */}
        {/* MOBILE                                           */}
        {/* ================================================= */}

        <MobileEventsTimeline />

        {/* ================================================= */}
        {/* DESKTOP                                          */}
        {/* ================================================= */}

        <DesktopEvents />
      </div>
    </section>
  );
};

export default EventsSection;