// Shows the event's dark-mode logo when it has one.
const EventLogoImage = ({ event, className = "", decorative = false }) => {
  const alt = decorative ? "" : `${event.title} logo`;

  if (!event.logo) {
    return null;
  }

  if (!event.darkLogo) {
    return (
      <img src={event.logo} alt={alt} draggable="false" className={className} />
    );
  }

  return (
    <>
      <img
        src={event.logo}
        alt={alt}
        draggable="false"
        className={`${className} dark:hidden`}
      />
      <img
        src={event.darkLogo}
        alt={alt}
        draggable="false"
        className={`${className} hidden dark:block`}
      />
    </>
  );
};

export default EventLogoImage;
