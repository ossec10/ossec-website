import { useState } from "react";

import {
  ArrowRight,
  ChevronRight,
  FileText,
  Folder,
  FolderOpen,
} from "lucide-react";
import { Link } from "react-router-dom";

import { archive } from "../data/projects";

/* ======================================================== */
/* ECOSYSTEM                                                */
/* ======================================================== */

// The two columns of the ecosystem view. Entries with a `to` open that part
// of the site.
const ecosystemColumns = [
  [
    {
      id: "open-source",
      name: "Open Source",
      items: [
        { name: "GNU / Linux", to: "/install-party" },
        { name: "Knowledge Sharing", to: "/resources" },
        { name: "OSSEC Magazine" },
      ],
    },
    {
      id: "learning",
      name: "Learning",
      items: [
        { name: "Workshops" },
        { name: "Competitions", to: "/events" },
        { name: "Hackathons", to: "/tunihack" },
      ],
    },
    {
      id: "cybersecurity",
      name: "Cybersecurity",
      items: [
        { name: "Security Challenges", to: "/resources" },
        { name: "CTF & Competitions", to: "/events" },
        { name: "Technical Projects", to: "/projects" },
      ],
    },
  ],
  [
    {
      id: "events",
      name: "Events",
      items: [
        { name: "Install Party", to: "/install-party" },
        { name: "TuniHack", to: "/tunihack" },
        { name: "Capture The Cup", to: "/events" },
        { name: "Way of the Warrior", to: "/events" },
        { name: "Code Clash", to: "/events" },
      ],
    },
    {
      id: "community",
      name: "Community",
      items: [
        { name: "Collaboration" },
        { name: "Innovation" },
        { name: "Dare To Share" },
      ],
    },
  ],
];

/* ======================================================== */
/* GALLERY                                                  */
/* ======================================================== */

const galleryImages = [
  "/events/tunihack/DSC_0816.webp",
  "/events/tunihack/DSC_0884.webp",
  "/events/tunihack/DSC_0940.webp",
  "/events/tunihack/DSC_0969.webp",
  "/events/tunihack/DSC_1073.webp",
  "/events/tunihack/DSC_1121.webp",
  "/events/tunihack/DSC_1155.webp",
  "/events/tunihack/DSC_1158.webp",
  "/events/tunihack/DSC_90851.webp",
  "/events/tunihack/DSC09202.webp",
  "/events/tunihack/DSC09204.webp",
  "/events/tunihack/DSC09207.webp",
  "/events/tunihack/DSC09210.webp",
  "/events/tunihack/DSC09223.webp",
  "/events/tunihack/DSC09313.webp",
  "/events/tunihack/DSC09316.webp",
];

const leftGalleryImages = galleryImages.filter(
  (_, index) => index % 2 === 0,
);

const rightGalleryImages = galleryImages.filter(
  (_, index) => index % 2 !== 0,
);

/* ======================================================== */
/* WINDOW MODES                                             */
/* ======================================================== */

const windowModes = [
  {
    id: "ecosystem",
    label: "Ecosystem",
  },
  {
    id: "projects",
    label: "Projects",
  },
  {
    id: "gallery",
    label: "Gallery",
  },
];

/* ======================================================== */
/* ECOSYSTEM VIEW                                           */
/* ======================================================== */

const panelStyle =
  "h-full rounded-[1.25rem] border border-[#122150]/8 bg-[#F8FBFC]/80 dark:border-white/10 dark:bg-[#080D1A]/50 sm:rounded-[1.5rem]";

const rowStyle =
  "flex min-h-9 w-full items-center gap-2.5 rounded-lg px-2 text-left";

const EcosystemItem = ({ item }) => {
  const icon = (
    <FileText
      size={15}
      strokeWidth={1.6}
      aria-hidden="true"
      className="shrink-0 opacity-70"
    />
  );

  if (!item.to) {
    return (
      <span
        className={`${rowStyle} text-sm text-[#122150]/70 dark:text-white/65`}
      >
        {icon}
        {item.name}
      </span>
    );
  }

  return (
    <Link
      to={item.to}
      className={`${rowStyle} group/item text-sm font-medium text-[#122150] transition-colors duration-200 hover:bg-[#2A7999]/12 hover:text-brand dark:text-white`}
    >
      {icon}
      {item.name}
      <ArrowRight
        size={14}
        aria-hidden="true"
        className="ml-auto shrink-0 text-brand transition-transform duration-200 group-hover/item:translate-x-0.5"
      />
    </Link>
  );
};

const EcosystemFolder = ({ category, isOpen, onToggle }) => {
  const FolderIcon = isOpen ? FolderOpen : Folder;

  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`${rowStyle} text-[15px] font-semibold transition-colors duration-200 hover:bg-[#122150]/5 dark:hover:bg-white/5`}
      >
        <FolderIcon
          size={17}
          strokeWidth={1.7}
          aria-hidden="true"
          className="shrink-0 text-brand"
        />
        {category.name}
        <ChevronRight
          size={15}
          aria-hidden="true"
          className={`ml-auto shrink-0 text-brand transition-transform duration-300 ${
            isOpen ? "rotate-90" : ""
          }`}
        />
      </button>

      {/* `inert` keeps the entries of a closed folder out of reach. */}
      <div
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="ml-4 overflow-hidden border-l border-[#2A7999]/25 pl-2">
          {category.items.map((item) => (
            <li key={item.name}>
              <EcosystemItem item={item} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const EcosystemView = () => {
  // A phone has room for two open folders, larger screens for all of them.
  const [openFolders, setOpenFolders] = useState(() => {
    const isWide = window.matchMedia("(min-width: 640px)").matches;

    return Object.fromEntries(
      ecosystemColumns
        .flat()
        .map(({ id }) => [
          id,
          isWide || id === "open-source" || id === "events",
        ]),
    );
  });

  return (
    <div
      className={`${panelStyle} grid content-start gap-x-6 gap-y-1 overflow-y-auto p-2.5 sm:grid-cols-2 sm:p-4`}
    >
      {ecosystemColumns.map((categories) => (
        <div key={categories[0].id} className="space-y-1 sm:space-y-2">
          {categories.map((category) => (
            <EcosystemFolder
              key={category.id}
              category={category}
              isOpen={openFolders[category.id]}
              onToggle={() =>
                setOpenFolders((current) => ({
                  ...current,
                  [category.id]: !current[category.id],
                }))
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
};

/* ======================================================== */
/* PROJECTS VIEW                                            */
/* ======================================================== */

const ProjectsView = () => (
  <div className={`${panelStyle} flex flex-col overflow-hidden`}>
    <div className="grid min-h-0 flex-1 content-start gap-x-8 gap-y-6 overflow-y-auto p-4 sm:grid-cols-2 sm:p-6">
      {archive.map((category) => (
        <section key={category.id}>
          <h4 className="flex items-center gap-2.5 text-[15px] font-semibold">
            <FolderOpen
              size={17}
              strokeWidth={1.7}
              aria-hidden="true"
              className="shrink-0 text-brand"
            />
            {category.name}
          </h4>

          <ul className="mt-2 divide-y divide-[#122150]/8 dark:divide-white/8">
            {category.projects.map((project) => (
              <li
                key={project.id}
                className="flex items-baseline justify-between gap-3 py-2.5 text-sm leading-5"
              >
                <span className="font-medium">{project.name}</span>
                <span className="shrink-0 text-[13px] text-[#122150]/70 dark:text-white/65">
                  {project.type}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>

    <Link
      to="/projects"
      className="flex min-h-13 shrink-0 items-center justify-between border-t border-[#122150]/8 px-4 text-sm font-semibold text-brand transition-colors duration-200 hover:bg-[#2A7999]/10 dark:border-white/10 sm:px-6"
    >
      See all projects
      <ArrowRight size={17} aria-hidden="true" />
    </Link>
  </div>
);

/* ======================================================== */
/* GALLERY IMAGE                                            */
/* ======================================================== */

const GalleryImage = ({
  src,
  index,
}) => {
  const heights = [
    "h-[120px] sm:h-[175px]",
    "h-[145px] sm:h-[205px]",
    "h-[130px] sm:h-[185px]",
    "h-[155px] sm:h-[215px]",
  ];

  return (
    <div
      className={`
        relative

        w-full
        shrink-0

        overflow-hidden

        rounded-xl

        border
        border-[#122150]/8

        bg-[#122150]/5

        dark:border-white/10

        sm:rounded-[1.25rem]

        ${
          heights[
            index % heights.length
          ]
        }
      `}
    >
      <img
        src={src}
        alt="TuniHack memory"
        loading="lazy"
        draggable="false"
        className="
          h-full
          w-full

          select-none
          object-cover

          transition-transform
          duration-700

          hover:scale-[1.035]
        "
      />
    </div>
  );
};

/* ======================================================== */
/* GALLERY COLUMN                                           */
/* ======================================================== */

const GalleryColumn = ({
  images,
  direction,
}) => {
  const doubledImages = [
    ...images,
    ...images,
  ];

  return (
    <div
      className="
        min-w-0
        flex-1

        overflow-hidden
      "
    >
      <div
        className={`
          flex
          flex-col

          gap-2.5

          sm:gap-3

          ${
            direction === "up"
              ? "ecosystem-gallery-up"
              : "ecosystem-gallery-down"
          }
        `}
      >
        {doubledImages.map(
          (image, index) => (
            <GalleryImage
              key={`${direction}-${image}-${index}`}
              src={image}
              index={
                index % images.length
              }
            />
          ),
        )}
      </div>
    </div>
  );
};

/* ======================================================== */
/* GALLERY VIEW                                             */
/* ======================================================== */

const GalleryView = () => {
  return (
    <div
      className="
        relative

        h-full

        overflow-hidden

        rounded-[1.25rem]

        border
        border-[#122150]/8

        bg-[#F8FBFC]/80

        p-2

        dark:border-white/10
        dark:bg-[#080D1A]/50

        sm:rounded-[1.5rem]
        sm:p-3
      "
    >
      <div
        className="
          pointer-events-none

          absolute
          inset-x-0
          top-0

          z-20

          h-12

          bg-gradient-to-b

          from-[#F8FBFC]
          to-transparent

          dark:from-[#080D1A]

          sm:h-16
        "
      />

      <div
        className="
          pointer-events-none

          absolute
          inset-x-0
          bottom-0

          z-20

          h-12

          bg-gradient-to-t

          from-[#F8FBFC]
          to-transparent

          dark:from-[#080D1A]

          sm:h-16
        "
      />

      <div
        className="
          flex
          h-full

          min-w-0

          gap-2.5

          sm:gap-3
        "
      >
        <GalleryColumn
          images={leftGalleryImages}
          direction="up"
        />

        <GalleryColumn
          images={rightGalleryImages}
          direction="down"
        />
      </div>
    </div>
  );
};

/* ======================================================== */
/* MAIN SECTION                                             */
/* ======================================================== */

const EcosystemSection = () => {
  const [activeMode, setActiveMode] =
    useState("ecosystem");

  const switchWithArrows = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];

    if (!step) {
      return;
    }

    const index = windowModes.findIndex((mode) => mode.id === activeMode);
    const next =
      windowModes[(index + step + windowModes.length) % windowModes.length];

    setActiveMode(next.id);
    document.getElementById(`window-tab-${next.id}`)?.focus();
  };

  return (
    <section
      id="ecosystem"
      className="
        relative

        overflow-x-clip

        bg-transparent

        px-4
        py-12

        text-[#122150]

        dark:text-white

        sm:px-8
        sm:py-24

        lg:px-12
        lg:py-28
      "
    >
      <style>
        {`
          @keyframes ecosystemPanelIn {
            from {
              opacity: 0;
              transform: translateY(6px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .ecosystem-panel-enter {
            animation:
              ecosystemPanelIn
              350ms
              cubic-bezier(0.22, 1, 0.36, 1)
              both;
          }

          @keyframes ecosystemGalleryUp {
            from {
              transform: translateY(0);
            }

            to {
              transform:
                translateY(
                  calc(-50% - 5px)
                );
            }
          }

          @keyframes ecosystemGalleryDown {
            from {
              transform:
                translateY(
                  calc(-50% - 5px)
                );
            }

            to {
              transform: translateY(0);
            }
          }

          .ecosystem-gallery-up {
            animation:
              ecosystemGalleryUp
              25s
              linear
              infinite;
          }

          .ecosystem-gallery-down {
            animation:
              ecosystemGalleryDown
              25s
              linear
              infinite;
          }

          .ecosystem-gallery-up:hover,
          .ecosystem-gallery-down:hover {
            animation-play-state: paused;
          }

          @media (prefers-reduced-motion: reduce) {
            .ecosystem-panel-enter,
            .ecosystem-gallery-up,
            .ecosystem-gallery-down {
              animation: none;
            }
          }
        `}
      </style>

      <div
        className="
          relative
          mx-auto

          w-full
          max-w-7xl
        "
      >
        {/* ================================================= */}
        {/* HEADING                                          */}
        {/* ================================================= */}

        <div className="text-center">
<h2
            className="
              mx-auto

              mt-4
              max-w-[340px]

              text-[1.9rem]
              font-semibold

              leading-[1.08]

              tracking-[-0.04em]

              sm:mt-6
              sm:max-w-3xl
              sm:text-5xl

              lg:text-[3.6rem]
            "
          >
            Learn. Build.

            <span className="text-brand">
              {" "}
              Share.
            </span>
          </h2>

          <p
            className="
              mx-auto

              mt-4
              max-w-[330px]

              text-center

              text-sm
              leading-6

              text-[#122150]/70

              dark:text-white/65

              sm:mt-5
              sm:max-w-2xl
              sm:text-base
              sm:leading-8

              lg:text-lg
            "
          >
            Explore the different areas
            that shape the OSSEC community,
            from open source and technical
            learning to cybersecurity,
            projects and events.
          </p>
        </div>

        {/* ================================================= */}
        {/* CONTENT                                          */}
        {/* ================================================= */}

        <div
          className="
            mt-9

            grid
            min-w-0

            gap-8

            sm:mt-14
            sm:gap-12

            lg:grid-cols-[0.65fr_1.35fr]
            lg:items-center
            lg:gap-20
          "
        >
          {/* =============================================== */}
          {/* PHILOSOPHY                                      */}
          {/* =============================================== */}

          <div
            className="
              min-w-0

              lg:self-center
            "
          >
<h3
              className="
                mx-auto

                mt-3
                max-w-[330px]

                text-center

                text-[1.65rem]
                font-semibold

                leading-[1.12]

                tracking-[-0.035em]

                sm:mx-0
                sm:mt-4
                sm:max-w-none
                sm:text-left
                sm:text-4xl
              "
            >
              Knowledge grows

              <span
                className="
                  block
                  text-brand
                "
              >
                when it is shared.
              </span>
            </h3>

            <p
              className="
                mx-auto

                mt-5
                max-w-[330px]

                text-center

                text-sm
                leading-6

                text-[#122150]/70

                dark:text-white/65

                sm:mx-0
                sm:mt-6
                sm:max-w-lg
                sm:text-left
                sm:text-base
                sm:leading-8
              "
            >
              OSSEC connects students
              through open source, Linux,
              cybersecurity, technical
              workshops, projects and major
              community events.
            </p>

            {/* Desktop / tablet motto */}
            <div
              className="
                mt-8

                hidden

                items-center
                gap-4

                sm:flex
              "
            >
              <span
                className="
                  h-px
                  w-10

                  bg-[#2A7999]
                "
              />

              <span
                className="
                  font-pinyon

                  whitespace-nowrap
                  text-5xl
                  lg:text-4xl
                  xl:text-5xl
                  leading-none

                  text-brand
                "
              >
                Dare To Share
              </span>
            </div>
          </div>

          {/* =============================================== */}
          {/* INTERACTIVE WINDOW                              */}
          {/* =============================================== */}

          <div
            className="
              relative

              flex
              min-w-0

              flex-col

              overflow-hidden

              rounded-[1.5rem]

              border
              border-[#122150]/10

              bg-white/80

              p-3.5

              shadow-[0_22px_65px_rgba(18,33,80,0.08)]

              backdrop-blur-xl

              dark:border-white/10
              dark:bg-white/[0.04]

              h-[604px]

              sm:h-[608px]
              sm:rounded-[2rem]
              sm:p-6

              lg:h-[625px]
              lg:p-7

              xl:h-[640px]
            "
          >
            <div
              className="
                pointer-events-none

                absolute

                -right-24
                -top-24

                size-72

                rounded-full

                bg-[#2A7999]/10

                blur-[90px]
              "
            />

            {/* Header */}

            <div className="relative z-20 flex shrink-0 items-center justify-between border-b border-[#122150]/8 pb-3 dark:border-white/10 sm:pb-4">
              <div
                role="tablist"
                aria-label="Explore OSSEC"
                onKeyDown={switchWithArrows}
                className="flex gap-1"
              >
                {windowModes.map((mode) => {
                  const isActive = activeMode === mode.id;

                  return (
                    <button
                      key={mode.id}
                      id={`window-tab-${mode.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="window-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveMode(mode.id)}
                      className={`min-h-10 rounded-full px-3.5 text-sm font-semibold transition-colors duration-200 sm:px-5 ${
                        isActive
                          ? "bg-[#122150] text-white dark:bg-[#2A7999]"
                          : "text-[#122150]/70 hover:bg-[#2A7999]/12 hover:text-brand dark:text-white/70"
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <span aria-hidden="true" className="hidden gap-2 pr-1 sm:flex">
                {windowModes.map((mode) => (
                  <span
                    key={mode.id}
                    className={`size-2.5 rounded-full transition-colors duration-200 ${
                      activeMode === mode.id
                        ? "bg-[#2A7999]"
                        : "bg-[#122150]/15 dark:bg-white/20"
                    }`}
                  />
                ))}
              </span>
            </div>

            {/* Body */}
            <div
              key={activeMode}
              id="window-panel"
              role="tabpanel"
              aria-labelledby={`window-tab-${activeMode}`}
              className="
                ecosystem-panel-enter

                relative
                z-10

                mt-3

                min-h-0
                min-w-0

                flex-1

                overflow-hidden

                sm:mt-4
              "
            >
              {activeMode ===
                "ecosystem" && (
                <EcosystemView />
              )}

              {activeMode ===
                "projects" && (
                <ProjectsView />
              )}

              {activeMode ===
                "gallery" && (
                <GalleryView />
              )}
            </div>
          </div>
        </div>

        {/* ================================================= */}
        {/* PHONE DARE TO SHARE                               */}
        {/* ================================================= */}

        <div
          className="
            mt-7

            flex
            items-center
            justify-center

            gap-3

            sm:hidden
          "
        >
          <span
            className="
              h-px
              w-8

              bg-[#2A7999]
            "
          />

          <span
            className="
              font-pinyon

              whitespace-nowrap

              text-[2.5rem]
              leading-none

              text-brand
            "
          >
            Dare To Share
          </span>

          <span
            className="
              h-px
              w-8

              bg-[#2A7999]
            "
          />
        </div>
      </div>
    </section>
  );
};

export default EcosystemSection;