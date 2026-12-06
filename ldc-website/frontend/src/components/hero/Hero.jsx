import { FaLinkedin, FaInstagram } from "react-icons/fa";
import { MdEmail, MdArrowOutward } from "react-icons/md";
import "./Hero.css";
import eventInfo from "../../data/eventInfo";
import SPEEDLINE_PATHS from "./speedlinePaths";
import ComicCloud from "../../assets/comic-cloud.png";
import { Link } from "react-router-dom";
import HalftoneBackground from "../HalftoneBackground";

const links = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/ldc_maceng/",
    icon: <FaInstagram />,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/mcmaster-engineering-leadership-development-conference-9169aa29b/?originalSubdomain=ca",
    icon: <FaLinkedin />,
  },
  {
    name: "Email",
    url: "mailto:ldcc@macengsociety.ca",
    icon: <MdEmail />,
  },
];
const PANEL =
  "border-2 border-black bg-[var(--mainbeige)] shadow-[4px_4px_0_var(--mainyellow)] leading-tight tracking-[0.06em] sm:tracking-[0.12em]";
const CTA_BUTTON =
  "inline-flex h-full min-h-11 w-full items-center justify-center gap-1.5 sm:gap-2 sm:whitespace-nowrap " +
  "rounded-t-xl rounded-b-xl border-2 border-black px-2 py-2 " +
  "font-['Moderustic',sans-serif] text-xs font-extrabold sm:text-sm " +
  "shadow-[3px_4px_0_#000] motion-safe:transition-[transform,box-shadow,background-color] " +
  "motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-1 " +
  "motion-safe:hover:rotate-0 hover:shadow-[4px_6px_0_#000] " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const TITLE_OUTLINE =
  "[-webkit-text-stroke:clamp(1.5px,0.8vw,10px)_#000] [paint-order:stroke_fill]";
const Hero = () => {
  return (
    <section
      className="relative isolate flex min-h-[calc(100svh-68px)] w-full flex-col overflow-hidden bg-[var(--mainmaroon)] font-['Moderustic',system-ui,sans-serif] lg:min-h-[calc(100dvh-68px)]"
    >
      <HalftoneBackground />

      {/* Comic speedlines */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 736 1040"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="hero-speedline-fade" gradientUnits="userSpaceOnUse" cx="368" cy="520" r="210">
            <stop offset="0%" stopColor="white" stopOpacity="0.02" />
            <stop offset="60%" stopColor="white" stopOpacity="0.1" />
            <stop offset="100%" stopColor="white" />
          </radialGradient>
          <mask id="hero-speedline-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="736" height="1040">
            <rect width="736" height="1040" fill="url(#hero-speedline-fade)" />
          </mask>
        </defs>
        <g mask="url(#hero-speedline-mask)" className="motion-safe:animate-[comic-rush_900ms_ease-out_both]">
          {SPEEDLINE_PATHS.map((path, index) => (
            <path
              key={index}
              d={path}
              fill={
                index % 3 === 0
                  ? "#500020"
                  : "var(--mainyellow)"
              }
            />
          ))}
        </g>
      </svg>
      {/* Comic cloud */}
      <img
        src={ComicCloud}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[45%] z-[1] w-[min(99%,760px)] -translate-x-1/2 -translate-y-1/2 select-none motion-safe:animate-[comic-cloud-pop_580ms_ease-out_90ms_both]"
      />
      {/* Main content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-4 py-7 text-center sm:px-6 sm:py-5 lg:px-8">
        {/* Eyebrow */}
        <div className="motion-safe:animate-[comic-drop_650ms_ease-out_50ms_both]">
          <span
            className={`${PANEL} inline-flex -rotate-2 items-center gap-2 px-3 py-1.5 text-xs font-extrabold uppercase text-[var(--mainmaroon)]`}
          >
            <span
              className="h-2 w-2 bg-[var(--mainmaroon)]"
              aria-hidden="true"
            />
            McMaster Engineering Presents
          </span>
        </div>
        {/* Event information */}
        <div
          className={`${PANEL} mt-[clamp(0.5rem,1.5svh,1rem)] flex max-w-full flex-col items-center justify-center gap-x-2 gap-y-1 px-3 py-2 text-[11px] font-extrabold uppercase text-[var(--mainmaroon)] sm:flex-row sm:flex-wrap sm:py-1.5 sm:text-[clamp(0.6875rem,1.05vw,0.83rem)] motion-safe:animate-[comic-drop_650ms_ease-out_150ms_both]`}
        >
          <span className="inline-flex items-center justify-center gap-2">
            <span>{eventInfo.date}</span>
            <span aria-hidden="true">•</span>
            <span>In person event</span>
          </span>
          <span className="hidden sm:inline" aria-hidden="true">•</span>
          <span>{eventInfo.location}</span>
        </div>
        {/* Main title */}
        <div className="mx-auto mt-5 w-full [container-type:inline-size]">
          <h1 className="grid w-full grid-cols-1 justify-items-center gap-[clamp(0.12rem,0.6svh,0.5rem)] font-['Bangers',Impact,sans-serif] font-normal uppercase leading-[0.88] tracking-[0.015em]">
            {/* Leadership */}
            <span
              className={`${TITLE_OUTLINE} -rotate-[1.5deg] whitespace-nowrap text-[clamp(3.5rem,8cqw,10rem)] text-[var(--mainyellow)] max-sm:text-[min(13cqw,3.5rem)]`}
            >
              <span className="block motion-safe:animate-[comic-drop_800ms_ease-out_250ms_both]">
                Leadership
              </span>
            </span>
            {/* Development */}
            <span className="rotate-[1deg] whitespace-nowrap">
              <span className="block motion-safe:animate-[comic-swipe_850ms_ease-out_400ms_both]">
                <span
                  className={`${TITLE_OUTLINE} block bg-[var(--mainyellow)] px-[0.16em] pb-[0.11em] pt-[0.13em] text-[clamp(4rem,10cqw,10.6rem)] leading-[0.92] text-[var(--mainmaroon)] [clip-path:polygon(2%_0%,100%_5%,98%_100%,0%_95%)] max-sm:text-[min(13cqw,4rem)]`}
                >
                  Development
                </span>
              </span>
            </span>
            {/* Conference and year */}
            <span className="flex -rotate-[1deg] items-center justify-center gap-[0.16em] whitespace-nowrap text-[var(--mainyellow)]">
              <span
                className={`${TITLE_OUTLINE} block text-[clamp(3.5rem,8cqw,8.5rem)] max-sm:text-[min(13cqw,3.5rem)] motion-safe:animate-[comic-drop_800ms_ease-out_620ms_both]`}
              >
                Conference
              </span>
              {/* Year sticker */}
              <span className="rotate-[7deg]">
                <span
                  className={`${TITLE_OUTLINE} block bg-[var(--mainyellow)] px-[0.12em] pb-[0.04em] pt-[0.1em] text-[clamp(2rem,4cqw,4.2rem)] leading-none text-[var(--mainmaroon)] max-sm:text-[min(6cqw,2rem)] motion-safe:animate-[comic-sticker_680ms_ease-out_950ms_both]`}
                >
                  '27
                </span>
              </span>
            </span>
          </h1>
        </div>
        {/* Description */}
        <p
          className={`${PANEL} mt-[clamp(0.75rem,2svh,1.4rem)] max-w-[620px] px-3 py-2 text-xs font-medium uppercase leading-snug text-[var(--mainmaroon)] sm:-rotate-1 sm:px-4 sm:text-[clamp(0.75rem,1.35vw,1rem)] motion-safe:animate-[comic-drop_700ms_ease-out_950ms_both]`}
        >
          Join us for McMaster’s
          <strong className="font-extrabold">
            {" "}annual student run engineering conference
          </strong>
        </p>
        {/* Conference actions */}
        <div className="mt-4 grid w-full max-w-[19rem] grid-cols-2 gap-3 px-1 sm:gap-4">
          <div className="motion-safe:animate-[comic-drop_650ms_ease-out_1000ms_both]">
            <Link
              to="/About"
              className={`${CTA_BUTTON} -rotate-2 bg-[var(--mainyellow)] text-black hover:bg-[#ffe27a]`}
            >
              Learn more
              <MdArrowOutward aria-hidden="true" className="shrink-0 text-base" />
            </Link>
          </div>
          <div className="motion-safe:animate-[comic-drop_650ms_ease-out_1075ms_both]">
            <Link
              to="/Sponsors"
              className={`${CTA_BUTTON} rotate-2 bg-[var(--mainbeige)] text-[var(--mainmaroon)] hover:bg-white`}
            >
              Sponsor us
              <MdEmail aria-hidden="true" className="shrink-0 text-base" />
            </Link>
          </div>
        </div>

        {/* Social links */}
        <div className="mt-5 flex items-center justify-center gap-3 motion-safe:animate-[comic-drop_650ms_ease-out_1150ms_both]">
          {links.map((link, index) => (
            <a
              key={link.name}
              href={link.url}
              target={link.name === "Email" ? undefined : "_blank"}
              rel={link.name === "Email" ? undefined : "noopener noreferrer"}
              aria-label={link.name}
              title={link.name}
              className={`${PANEL} flex h-11 w-11 items-center justify-center text-xl text-[var(--mainmaroon)]
                transition-all duration-200 ease-out
                hover:-translate-y-1
                hover:rotate-0
                hover:bg-white
                hover:shadow-[6px_6px_0_var(--mainyellow)]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                motion-reduce:transition-none
                ${index % 2 === 0 ? "-rotate-6" : "rotate-6"}`}
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Hero;



