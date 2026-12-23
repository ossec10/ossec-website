import { Link } from "react-router-dom";

import sadMascot from "../assets/sad_mascot.webp";

const NotFoundPage = () => (
  <main className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-8 px-5 py-28 text-center sm:px-8">
    <img src={sadMascot} alt="" className="h-52 w-auto" />

    <div>
      <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
        This page does not exist
      </h1>
      <p className="mx-auto mt-4 max-w-md leading-7 text-[#122150]/70 dark:text-white/65">
        The link may be old or mistyped. Go back to the home page, or see what
        the club is organizing.
      </p>
    </div>

    <div className="flex flex-wrap justify-center gap-3">
      <Link
        to="/"
        className="inline-flex min-h-11 items-center rounded-full bg-[#122150] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#2A7999] dark:bg-[#2A7999] dark:hover:bg-[#23677F]"
      >
        Go to the home page
      </Link>
      <Link
        to="/events"
        className="inline-flex min-h-11 items-center rounded-full border border-[#122150]/20 px-6 text-sm font-semibold transition-colors hover:border-brand hover:text-brand dark:border-white/20"
      >
        See events
      </Link>
    </div>
  </main>
);

export default NotFoundPage;
