import { useId } from "react";

const StatusPage = ({ title, heading, description, children }) => {
  const headingId = useId();

  return (
    <div className="min-h-[70vh] bg-[var(--mainbeige,#faf6eb)] font-['Moderustic',sans-serif] text-[#211a1b]">
      <div className="mx-auto max-w-screen-xl px-5 pb-12 pt-6 sm:px-10 sm:pb-16">
        <h1 className="border-b-2 border-[var(--mainmaroon,#780031)] pb-2 font-['Bangers',Impact,sans-serif] text-4xl font-normal tracking-wide text-[var(--mainmaroon,#780031)] sm:text-5xl">
          {title}
        </h1>

        <section
          aria-labelledby={headingId}
          className="relative isolate mt-6 grid min-h-[26rem] place-items-center overflow-hidden border-2 border-[#211a1b] bg-[var(--mainmaroon,#780031)] px-5 py-12 sm:mt-8 sm:px-10 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-60
                       [background-image:radial-gradient(#211a1b_2px,transparent_2.5px)]
                       [background-size:11px_11px]
                       [mask-image:linear-gradient(120deg,#000,transparent_55%,#000)]"
          />

          <div className="relative w-full max-w-2xl border-2 border-[#211a1b] bg-[var(--mainbeige,#faf6eb)] px-4 py-8 text-center shadow-[6px_6px_0_#211a1b] sm:px-10 sm:py-12">
            <h2
              id={headingId}
              className="mx-auto w-fit -rotate-2 border-2 border-[#211a1b] bg-[var(--mainyellow,#ffca38)] px-3 py-2
                         font-['Bangers',Impact,sans-serif] text-[clamp(2.25rem,8vw,5rem)] font-normal leading-none
                         tracking-wide text-[var(--mainmaroon,#780031)] shadow-[3px_3px_0_#211a1b] sm:px-6"
            >
              {heading}
            </h2>

            {description && (
              <p className="mx-auto mt-7 max-w-[48ch] text-base leading-relaxed sm:text-lg">
                {description}
              </p>
            )}

            {children}
          </div>
        </section>
      </div>
    </div>
  );
};

export default StatusPage;
