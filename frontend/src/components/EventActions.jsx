import { CalendarPlus } from "lucide-react";
import { Link } from "react-router-dom";

import { getEventStatus, getGoogleCalendarUrl } from "../data/events";
import { primaryButton, secondaryButton } from "./buttonStyles";

// What a visitor can do with an event: open its page, or save the date while
// it is still to come. A past event without a page has nothing to offer.
const EventActions = ({ event, children, className = "" }) => {
  const isUpcoming = getEventStatus(event) === "upcoming";

  if (!event.link && !isUpcoming && !children) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {event.link && (
        <Link to={event.link} className={primaryButton}>
          Discover the event
        </Link>
      )}
      {isUpcoming && (
        <a
          href={getGoogleCalendarUrl(event)}
          target="_blank"
          rel="noreferrer"
          className={event.link ? secondaryButton : primaryButton}
        >
          <CalendarPlus size={17} aria-hidden="true" />
          Add to Google Calendar
        </a>
      )}
      {children}
    </div>
  );
};

export default EventActions;
