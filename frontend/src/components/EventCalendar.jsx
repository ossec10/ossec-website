import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import events, {
  formatEventDate,
  getEventStatus,
  getNextEvent,
} from "../data/events";
import { secondaryButton } from "./buttonStyles";
import EventActions from "./EventActions";
import EventLogoImage from "./EventLogoImage";
import PageHeader from "./PageHeader";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const monthName = new Intl.DateTimeFormat("en-GB", { month: "long" });
const monthAndYear = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
});

const toKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const getMonth = (date, offset = 0) =>
  new Date(date.getFullYear(), date.getMonth() + offset, 1);

const getEventMonth = (event) => getMonth(new Date(`${event.startDate}T00:00:00`));

// Full weeks, Monday first, that cover the month.
const getDays = (month) => {
  const before = (month.getDay() + 6) % 7;
  const length = getMonth(month, 1) - month;
  const weeks = Math.ceil((before + Math.round(length / 86400000)) / 7);

  return Array.from(
    { length: weeks * 7 },
    (_, index) =>
      new Date(month.getFullYear(), month.getMonth(), index - before + 1),
  );
};

const card =
  "rounded-[1.5rem] border border-[#122150]/10 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:rounded-[2rem]";

const arrowButton =
  "flex size-11 items-center justify-center rounded-full bg-[#122150]/6 text-[#122150] transition-colors duration-200 hover:bg-[#2A7999]/15 hover:text-brand dark:bg-white/8 dark:text-white dark:hover:bg-white/14";

const Day = ({ date, isOutside, isToday, event }) => {
  const number = (
    <span
      className={`flex size-7 items-center justify-center rounded-full text-sm tabular-nums ${
        isToday ? "bg-[#122150] font-semibold text-white dark:bg-[#2A7999]" : ""
      }`}
    >
      {date.getDate()}
      {isToday && <span className="sr-only"> (today)</span>}
    </span>
  );

  if (!event) {
    return (
      <div
        className={`min-h-13 rounded-xl p-1 sm:min-h-24 sm:p-2 ${
          isOutside
            ? "text-[#122150]/65 dark:text-white/55"
            : "bg-[#122150]/[0.03] dark:bg-white/[0.03]"
        }`}
      >
        {number}
      </div>
    );
  }

  // Leads to the event's details, which sit below the month on a phone.
  return (
    <a
      href={`#${event.id}`}
      aria-label={`${event.title}, ${formatEventDate(event)}`}
      className="flex min-h-13 flex-col rounded-xl bg-[#2A7999]/15 p-1 ring-1 ring-inset ring-[#2A7999]/50 transition-colors duration-200 hover:bg-[#2A7999]/25 sm:min-h-24 sm:p-2"
    >
      {number}
      <span className="flex min-h-0 flex-1 items-center justify-center">
        <EventLogoImage
          event={event}
          decorative
          className="h-6 w-auto max-w-full object-contain sm:h-13"
        />
      </span>
    </a>
  );
};

const EventCalendar = () => {
  const today = new Date();
  const nextEvent = getNextEvent();

  // Opens on the month of the next event, so the page never starts empty.
  const [month, setMonth] = useState(() =>
    nextEvent ? getEventMonth(nextEvent) : getMonth(today),
  );

  const monthKey = toKey(month).slice(0, 7);
  const isThisMonth = monthKey === toKey(today).slice(0, 7);
  const monthEvents = events.filter(
    (event) =>
      event.startDate.slice(0, 7) <= monthKey &&
      monthKey <= event.endDate.slice(0, 7),
  );

  return (
    <main className="relative z-10 min-h-screen px-4 pb-20 pt-28 text-[#122150] dark:text-white sm:px-6 sm:pt-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <PageHeader title="Events calendar">
          Workshops, competitions and hackathons from OSSEC, month by month.
        </PageHeader>

        <div className="grid items-start gap-5 lg:grid-cols-[1.45fr_1fr] lg:gap-6">
          <section aria-label="Month" className={`${card} p-3 sm:p-7`}>
            <div className="mb-5 flex items-center justify-between gap-3 px-1 sm:mb-6">
              <h2
                aria-live="polite"
                className="text-lg font-semibold tracking-[-0.03em] sm:text-2xl"
              >
                {monthAndYear.format(month)}
              </h2>
              <div className="flex items-center gap-2">
                {!isThisMonth && (
                  <button
                    type="button"
                    onClick={() => setMonth(getMonth(today))}
                    className={`${secondaryButton} max-sm:px-3.5`}
                  >
                    Today
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() => setMonth(getMonth(month, -1))}
                  className={arrowButton}
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() => setMonth(getMonth(month, 1))}
                  className={arrowButton}
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
              {weekdays.map((day) => (
                <span
                  key={day}
                  className="pb-1 text-center text-xs font-medium text-[#122150]/70 dark:text-white/65 sm:text-sm"
                >
                  {day}
                </span>
              ))}
              {getDays(month).map((date) => {
                const key = toKey(date);
                const isOutside = !key.startsWith(monthKey);

                return (
                  <Day
                    key={key}
                    date={date}
                    isOutside={isOutside}
                    isToday={key === toKey(today)}
                    event={
                      isOutside
                        ? undefined
                        : monthEvents.find(
                            (event) =>
                              event.startDate <= key && key <= event.endDate,
                          )
                    }
                  />
                );
              })}
            </div>
          </section>

          <section aria-label="Events this month" className="space-y-5">
            {monthEvents.map((event) => (
              <article
                key={event.id}
                id={event.id}
                className={`${card} scroll-mt-6 p-5 transition-colors target:border-[#2A7999]/60 dark:target:border-[#2A7999] sm:p-7`}
              >
                <EventLogoImage
                  event={event}
                  decorative
                  className={`w-auto max-w-[220px] object-contain object-left ${
                    event.tallLogo ? "h-36" : "h-24"
                  }`}
                />
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.035em]">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-6 text-brand">
                  {formatEventDate(event)}
                  {event.location && (
                    <span className="block">{event.location}</span>
                  )}
                </p>
                <p className="mt-4 text-[15px] leading-7 text-[#122150]/70 dark:text-white/65">
                  {event.shortDescription}
                </p>
                {getEventStatus(event) === "past" && !event.link && (
                  <p className="mt-4 text-sm font-medium text-[#122150]/70 dark:text-white/65">
                    This event is over.
                  </p>
                )}
                <EventActions event={event} className="mt-6" />
              </article>
            ))}

            {monthEvents.length === 0 && (
              <div className={`${card} p-5 sm:p-7`}>
                <h3 className="text-xl font-semibold tracking-[-0.03em]">
                  No events in {monthName.format(month)}
                </h3>
                {nextEvent && (
                  <>
                    <p className="mt-3 text-[15px] leading-7 text-[#122150]/70 dark:text-white/65">
                      The next one is {nextEvent.title}, on{" "}
                      {formatEventDate(nextEvent)}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setMonth(getEventMonth(nextEvent))}
                      className={`${secondaryButton} mt-5`}
                    >
                      Go to {monthName.format(getEventMonth(nextEvent))}
                    </button>
                  </>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default EventCalendar;
