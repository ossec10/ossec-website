import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import mascot from "../assets/excited_mascot.webp";
import {
  formatEventDate,
  getEventStart,
  getEventStatus,
  getNextEvent,
} from "../data/events";
import { secondaryButton } from "./buttonStyles";
import EventActions from "./EventActions";
import EventLogoImage from "./EventLogoImage";

const getTimeLeft = (event) => {
  const seconds = Math.max(
    0,
    Math.floor((getEventStart(event) - Date.now()) / 1000),
  );

  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
};

const EventTitle = ({ event }) => {
  const [firstWord, ...rest] = event.title.split(" ");
  const [firstLine, secondLine] = event.titleLines ?? [
    firstWord,
    rest.join(" "),
  ];

  return (
    <h2 className="text-[clamp(2.5rem,11.5vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.055em] sm:text-7xl lg:text-[5.6rem]">
      <span className="block">{firstLine}</span>
      {secondLine && <span className="block text-brand">{secondLine}</span>}
    </h2>
  );
};

const EventCountdown = () => {
  const [event, setEvent] = useState(() => getNextEvent());
  const [timeLeft, setTimeLeft] = useState(() =>
    event ? getTimeLeft(event) : null,
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      const nextEvent = getNextEvent();
      setEvent(nextEvent);
      setTimeLeft(nextEvent ? getTimeLeft(nextEvent) : null);
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const isOngoing = event && getEventStatus(event) === "ongoing";

  const calendarLink = (
    <Link to="/calendar" className={secondaryButton}>
      View calendar
    </Link>
  );

  return (
    <div className="grid items-center gap-7 rounded-[1.5rem] border border-[#122150]/10 bg-white/75 p-5 shadow-[0_22px_65px_rgba(18,33,80,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:rounded-[2.25rem] sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 lg:p-12">
      <div className="lg:order-2">
        {event ? (
          <EventLogoImage
            event={event}
            className="h-28 w-auto max-w-full object-contain object-left sm:h-40 lg:h-72 lg:max-w-[340px]"
          />
        ) : (
          <img
            src={mascot}
            alt=""
            className="h-28 w-auto object-contain sm:h-40 lg:h-60"
          />
        )}
      </div>

      {event && timeLeft ? (
        <div className="min-w-0">
          <p className="mb-4 text-sm font-medium leading-6 text-brand sm:mb-5 sm:text-base">
            {isOngoing ? "Happening now" : "Next event"}:{" "}
            {[formatEventDate(event), event.location]
              .filter(Boolean)
              .join(", ")}
          </p>
          <EventTitle event={event} />

          {!isOngoing && (
            <div role="timer" aria-label="Time left" className="mt-7 sm:mt-9">
              <dl className="grid grid-cols-4 gap-2 sm:gap-3">
                {Object.entries(timeLeft).map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col-reverse rounded-2xl bg-[#122150]/[0.045] py-4 text-center dark:bg-white/[0.055] sm:py-5"
                  >
                    <dt className="mt-1 text-xs font-medium text-[#122150]/70 dark:text-white/65 sm:text-sm">
                      {label}
                    </dt>
                    <dd className="text-3xl font-semibold tabular-nums tracking-[-0.03em] sm:text-5xl">
                      {String(value).padStart(2, "0")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <EventActions event={event} className="mt-6 sm:mt-7">
            {calendarLink}
          </EventActions>
        </div>
      ) : (
        <div>
          <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
            No events scheduled
          </h2>
          <p className="mb-6 mt-3 text-base leading-7 text-[#122150]/70 dark:text-white/65">
            Check back soon for the club&apos;s next activity.
          </p>
          {calendarLink}
        </div>
      )}
    </div>
  );
};

export default EventCountdown;
