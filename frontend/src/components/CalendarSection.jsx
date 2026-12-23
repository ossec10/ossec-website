import EventCountdown from "./EventCountdown";

const CalendarSection = () => {
  return (
    <section
      id="calendar"
      className="relative isolate overflow-x-clip bg-transparent py-14 text-[#122150] dark:text-white sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-6xl">
          <EventCountdown />
        </div>
      </div>
    </section>
  );
};

export default CalendarSection;
