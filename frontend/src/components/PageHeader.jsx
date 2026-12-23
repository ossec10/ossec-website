// The title block at the top of the Projects, Resources and Calendar pages.
const PageHeader = ({ title, children }) => (
  <header className="mb-10 max-w-3xl sm:mb-14">
    <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#122150] dark:text-white sm:text-6xl">
      {title}
    </h1>
    <p className="mt-4 text-base leading-7 text-[#122150]/70 dark:text-white/65 sm:mt-5 sm:text-lg sm:leading-8">
      {children}
    </p>
  </header>
);

export default PageHeader;
