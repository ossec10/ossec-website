import drop from "../data/drop";

import DropStory from "./DropStory";

const ShirtSection = () => {
  return (
    <section
      id="shirt"
      className="
        relative

        bg-transparent

        py-24

        text-[#122150]

        dark:text-white

        sm:py-28

        lg:py-32
      "
    >
      <div
        className="
          mx-auto

          max-w-7xl

          px-5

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

            max-w-3xl

            text-center
          "
        >
          <h2
            className="
              mt-7

              text-4xl
              font-semibold

              leading-[1.05]

              tracking-[-0.045em]

              sm:text-5xl

              lg:text-6xl
            "
          >
            Wear the

            <span
              className="
                text-brand
              "
            >
              {" "}
              community.
            </span>
          </h2>

          <p
            className="
              mx-auto

              mt-6
              max-w-xl

              text-balance
              text-base
              leading-8

              text-[#122150]/70

              dark:text-white/65

              sm:text-lg
            "
          >
            OSSEC identity, cybersecurity
            and community culture, on a
            polo and a hoodie.
          </p>
        </div>

        {drop.map((item) => (
          <DropStory key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default ShirtSection;
