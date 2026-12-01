import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link } from "react-router-dom";
import Logo from "../assets/2026-icon.png";

const navLinks = [
  { title: "About", path: "/About" },
  { title: "Agenda", path: "/404" },
  { title: "Sponsors", path: "/404" },
  { title: "Team", path: "/Team" },
  { title: "FAQ", path: "/FAQ" },
];

const contactLinks = [
  { label: "Instagram", href: "https://www.instagram.com/ldc_maceng/", Icon: FaInstagram, external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mcmaster-engineering-leadership-development-conference-9169aa29b/?originalSubdomain=ca",
    Icon: FaLinkedin,
    external: true,
  },
  { label: "Email", href: "mailto:ldcc@macengsociety.ca", Icon: MdEmail },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--footer-maroon)]";

function scrollToTop() {
  window.scrollTo(0, 0);
}

const Footer = () => (
  <footer className="flex flex-col items-center bg-[var(--mainbeige,#faf6eb)] px-5 py-10 text-center
                     font-['Moderustic',system-ui,sans-serif] text-[var(--footer-maroon)]
                     shadow-[0_-2px_6px_rgb(0_0_0/0.08)] [--footer-maroon:var(--mainmaroon,#780031)]">
    <Link to="/" aria-label="Leadership Development Conference home" onClick={scrollToTop} className={focusRing}>
      <img src={Logo} alt="" className="h-[4.5rem] w-16 select-none object-contain" />
    </Link>

    <nav aria-label="Social and contact links" className="mt-4 flex items-center justify-center gap-1">
      {contactLinks.map(({ label, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={label}
          className={`${focusRing} grid h-11 w-11 place-items-center rounded-full text-xl
                      hover:bg-black/5 motion-safe:transition-colors`}
        >
          <Icon aria-hidden="true" />
        </a>
      ))}
    </nav>

    <nav aria-label="Footer navigation">
      <ul className="flex list-none flex-wrap items-center justify-center gap-x-3 gap-y-2 py-4
                     text-xs font-semibold sm:gap-x-6 sm:text-sm">
        {navLinks.map(({ title, path }) => (
          <li key={title}>
            <Link to={path} onClick={scrollToTop} className={`${focusRing} underline-offset-4 hover:underline`}>
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
    
    <p className="pt-4 text-xs">© {new Date().getFullYear()} Leadership Development Conference</p>
  </footer>
);

export default Footer;
