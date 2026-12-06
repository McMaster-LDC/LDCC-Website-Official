import { MdArrowOutward, MdEmail } from "react-icons/md";
import MacLogo from "/src/assets/McMaster Uni Logo.png";
import MacFireball from "/src/assets/fireball.png";
import MacEngLogo from "/src/assets/macenglogo.png";
import MacEngSocLogo from "/src/assets/macengsocietylogo.png";

const packageFile = "Leadership Development Conference Sponsorship Package 2027.pdf";
const packageUrl = `${import.meta.env.BASE_URL}${encodeURIComponent(packageFile)}`;
const gutter = "px-[clamp(1.25rem,4.5vw,5rem)]";
const display = "font-['Bangers',Impact,sans-serif] font-normal";
const sectionTitle = `${display} text-[clamp(2.45rem,4.6vw,5rem)] leading-none tracking-[0.02em]`;
const columns =
  "grid min-w-0 items-center gap-y-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,.88fr)] lg:gap-x-[4vw]";
const body = "text-base leading-relaxed lg:text-lg lg:leading-relaxed";
const focusRing = "focus-visible:outline focus-visible:outline-2";
const inkRays = [
  { path: "M5 2 41 29 1 9Z", animation: "motion-safe:animate-[ldc-about-ray_260ms_ease-out_95ms_both]" },
  { path: "M3 33 41 47 1 40Z", animation: "motion-safe:animate-[ldc-about-ray_260ms_ease-out_155ms_both]" },
  { path: "M15 59 42 54 18 66Z", animation: "motion-safe:animate-[ldc-about-ray_260ms_ease-out_215ms_both]" },
];

const partners = [
  {
    name: "McMaster Engineering",
    logo: MacEngLogo,
    url: "https://www.eng.mcmaster.ca/",
  },
  {
    name: "McMaster Engineering Society",
    logo: MacEngSocLogo,
    url: "https://www.macengsociety.ca/",
  },
];

function TitleRays({ mirrored = false }) {
  const placement = mirrored ? "shrink-0" : "absolute left-0 top-1/2 -translate-x-[62%] -translate-y-1/2";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 68"
      fill="currentColor"
      className={`pointer-events-none w-[clamp(1.125rem,2.6vw,2.6rem)] ${placement}`}
    >
      <g transform={mirrored ? "translate(44 0) scale(-1 1)" : undefined}>
        {inkRays.map(({ path, animation }) => (
          <path key={path} d={path} className={`origin-right [transform-box:fill-box] ${animation}`} />
        ))}
      </g>
    </svg>
  );
}

export default function Sponsors() {
  return (
    <main
      className="isolate w-full min-w-0 overflow-x-clip bg-[var(--ldc-paper)] text-[var(--ldc-ink)]
                 font-['Moderustic',system-ui,sans-serif] [--ldc-ink:#211a1b]
                 [--ldc-paper:var(--mainbeige,#faf6eb)] [--ldc-maroon:var(--mainmaroon,#780031)]
                 [--ldc-yellow:var(--mainyellow,#ffca38)]"
    >
      <header className={`${gutter} flex items-center gap-5 pt-8 sm:gap-8 sm:pt-12`}>
        <div className="relative isolate flex w-fit max-w-full items-center gap-1 pl-3 sm:gap-2
                        motion-safe:animate-[ldc-about-enter_440ms_ease-out_both]">
          <TitleRays />
          <h1 className={`${display} relative z-10 -rotate-[4deg] text-[clamp(2.125rem,12.25vw,4.25rem)]
                          uppercase leading-[.94] tracking-[.025em] text-[var(--ldc-yellow)]
                          [paint-order:stroke_fill] [-webkit-text-stroke:clamp(2px,.27vw,4px)_var(--ldc-ink)]
                          [text-shadow:.025em_.045em_0_var(--ldc-ink)] sm:text-[clamp(4.25rem,9.3vw,9.5rem)]`}>
            Sponsors
          </h1>
          <TitleRays mirrored />
        </div>
      </header>

      <section aria-labelledby="sponsor-partners-heading" className={`${gutter} ${columns} py-10 sm:py-14`}>
        <div className="min-w-0">
          <h2 id="sponsor-partners-heading" className={sectionTitle}>
            McMaster{" "}
            <span className="whitespace-nowrap">
              <span className="text-[var(--ldc-maroon)]">|</span> Engineering
            </span>
          </h2>
          <div className={`${body} mt-4 max-w-[64ch] space-y-3 text-[#463c3e]`}>
            <p>
              Ranked among the top 100 schools in the world, McMaster University is home to one of the
              largest engineering programs in Canada and has been{" "}
              <strong className="font-semibold">our partner since 2020.</strong>
            </p>
            <p>
              MacEng continues to support the Leadership Development Conference - allowing students to
              gain more exposure to the world of Engineering, learn from industry professionals and
              develop the skills they need to thrive as future leaders!
            </p>
          </div>
        </div>

        <ul className="grid list-none gap-px border border-[var(--ldc-ink)] bg-[#ded5c9]
                       shadow-[4px_4px_0_var(--ldc-yellow)] sm:grid-cols-2 lg:grid-cols-1">
          {partners.map(({ name, logo, url }) => (
            <li key={name} className="min-w-0">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${focusRing} group relative flex h-full min-h-24 items-center justify-center bg-white
                            px-12 py-4 hover:bg-[#fffbf4] focus-visible:-outline-offset-4
                            focus-visible:outline-[var(--ldc-maroon)] motion-safe:transition-colors`}
              >
                <img src={logo} alt={name} decoding="async" className="h-16 w-full max-w-[16rem] object-contain" />
                <span className="sr-only"> (opens in a new tab)</span>
                <MdArrowOutward
                  aria-hidden="true"
                  className="absolute right-4 top-4 text-lg text-[var(--ldc-maroon)]
                             motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5
                             motion-safe:group-hover:translate-x-0.5"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="sponsor-us-heading"
        className={`${gutter} relative isolate overflow-hidden border-y-2 border-[var(--ldc-ink)]
                    bg-[var(--ldc-maroon)] py-9 text-white sm:py-12`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/3 opacity-[.14]
                     [background-image:radial-gradient(currentColor_2px,transparent_2.5px)]
                     [background-size:11px_11px] [mask-image:linear-gradient(to_right,transparent,black)]"
        />
        <div className={columns}>
          <div>
            <h2 id="sponsor-us-heading" className={sectionTitle}>Sponsor Us</h2>
            <p className={`${body} mt-4 max-w-[64ch] text-white/95`}>
              The Leadership Development Conference is a conference for students, run by students - aiming to
              inspire the next generation of engineers. Our conference team is dedicated to fostering leadership,
              growth and meaningful connections among the Undergraduate Engineering body at McMaster.
            </p>
          </div>
          <div className="lg:border-l lg:border-white/30 lg:pl-7">
            <p className={`${body} max-w-[64ch] text-white/95`}>
              The LDC is only made possible through the generous support of our sponsors - by partnering with us,
              you directly contribute to empowering future engineers, innovators, and leaders.
            </p>
            <a
              href="mailto:ldcc@macengsociety.ca"
              className={`${focusRing} mt-5 inline-flex min-h-11 items-center gap-2.5 rounded-sm border-2
                          border-[var(--ldc-ink)] bg-[var(--ldc-yellow)] px-5 py-2.5 text-base font-bold
                          text-[var(--ldc-ink)] shadow-[3px_3px_0_var(--ldc-ink)] hover:bg-[#ffe27a]
                          focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:transition-transform
                          motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0.5`}
            >
              <MdEmail aria-hidden="true" className="text-lg" />
              Become a sponsor!
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="sponsorship-package-heading" className={`${gutter} py-10 sm:py-14`}>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 id="sponsorship-package-heading" className={sectionTitle}>Sponsorship Package</h2>
          <a
            href={packageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${focusRing} inline-flex min-h-11 items-center gap-1.5 font-semibold text-[var(--ldc-maroon)]
                        underline underline-offset-4 hover:decoration-2 focus-visible:outline-offset-4`}
          >
            Open PDF <span className="sr-only">in a new tab</span>
            <MdArrowOutward aria-hidden="true" />
          </a>
        </div>
        <iframe
          src={packageUrl}
          title="LDC sponsorship package PDF preview"
          loading="lazy"
          className="mt-5 block h-[clamp(22rem,100svh,48rem)] w-full border border-[var(--ldc-ink)] bg-white"
        />
      </section>
    </main>
  );
}



