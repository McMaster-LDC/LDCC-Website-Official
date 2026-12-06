import { useState } from "react";
import { FaChevronDown, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";
import eventInfo from "../data/eventInfo";

const initialQuestionCount = 5;
const gutter = "px-[clamp(1.25rem,4.5vw,5rem)]";
const display = "font-['Bangers',Impact,sans-serif] font-normal";
const focusRing = "focus-visible:outline focus-visible:outline-2";
const inlineLink = `${focusRing} rounded-sm font-normal text-[#165781] underline decoration-1 underline-offset-[3px]
                    hover:text-[#103b59] hover:decoration-2 focus-visible:outline-offset-2`;

const instagramUrl = "https://www.instagram.com/ldc_maceng/";
const socialLinks = [
  { name: "Instagram", href: instagramUrl, Icon: FaInstagram },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mcmaster-engineering-leadership-development-conference-9169aa29b/?originalSubdomain=ca",
    Icon: FaLinkedin,
  },
];

const eventDetails = [
  { label: "Date", value: eventInfo.date },
  { label: "Time", value: eventInfo.time },
  { label: "Location", value: [eventInfo.venue, eventInfo.location].filter(Boolean).join(", ") },
];

const topics = [
  {
    title: "Who are we?",
    answer: (
      <p>
        A <Link to="/Team" className={inlineLink}>team of like-minded engineering students</Link> who
        have a passion for innovation and a dream to help others reach their engineering goals.
      </p>
    ),
  },
  {
    title: "Who is organizing the event?",
    answer: "The conference is organized by the LDCC (Leadership Development Conference Committee) under the McMaster Engineering Society (MES), showcasing talent and innovation from the McMaster community.",
  },
  {
    title: "Where and when is the conference?",
    answer: (
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[auto_auto_minmax(0,1fr)]">
        {eventDetails.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm font-semibold text-[var(--ldc-maroon)]">{label}</dt>
            <dd className="mt-0.5">{value || "TBD"}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    title: "Is the conference open to students from all disciplines or only engineering?",
    answer: "While the conference is tailored for engineering students, attendees from all disciplines interested in engineering, personal branding and career growth are welcome to join.",
  },
  {
    title: "What topics will be covered during the conference?",
    answer: "Topics include personal branding strategies, leveraging LinkedIn, building a professional portfolio, and effective networking techniques.",
  },
  {
    title: "Is registration open?",
    answer: "Official registration will be open soon!",
  },
  {
    title: "Will there be opportunities to network with industry professionals?",
    answer: "Yes, there will be dedicated networking sessions with industry professionals, students who have experience in the industry, and recruiters from companies.",
  },
  // {
  //   title: "What does 'Exclusive Workshop' mean?",
  //   answer: "Our Exclusive Workshop is a unique opportunity for students to engage with our top-tier sponsor in a more intimate setting. This is a chance to ask questions, learn from their experiences, and gain valuable insights. They will be holding a personalized workshop for a select group of students.",
  // },
  {
    title: "What is a conference? What can I expect?",
    answer: (
      <p>
        <Link to="/About" className={inlineLink}>The conference</Link> is an event that includes keynote
        speakers, industry professionals, networking sessions, and workshops. Attendees will have the
        opportunity to learn from industry leaders, connect with peers, and gain valuable insights
        into personal branding and career growth.
      </p>
    ),
  },
  {
    title: "Is this the first year LDC is running?",
    answer: "Nope! This is an annual event hosted by the McMaster Engineering Society and run by the Leadership Development Conference Committee. In fact, this is our fourth year running!",
  },
  {
    title: "Do I have to pay to attend the event?",
    answer: "Absolutely not. This event is completely free, but space is limited!",
  },
  // {
  //   title: "Will I get a 0.5% bonus for 1p13 or 1p10, as we got that last year?",
  //   answer: "We have 1p10 bonus confirmed! However, we are still working to get 1p13.",
  // },
  {
    title: "How can I prepare for the event?",
    answer: "Come prepared to network and engage with speakers. Think about what leadership and personal brand mean to you. Dress professionally, especially if you plan on getting a LinkedIn headshot!",
  },
  {
    title: "What can I expect from the event?",
    answer: (
      <ul className="list-outside list-disc space-y-1.5 pl-5 marker:text-[var(--ldc-maroon)]">
        <li>Listen to inspiring keynote speakers and industry professionals.</li>
        <li>Participate in networking sessions to connect with peers and industry leaders.</li>
        <li>Receive professional LinkedIn headshots to enhance your online presence.</li>
        <li>Learn practical skills for personal branding, leadership, and career growth.</li>
      </ul>
    ),
  },
  {
    title: "How can I stay updated on event details?",
    answer: (
      <p>
        Follow the{" "}
        <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className={inlineLink}>
          LDC Instagram page<span className="sr-only"> (opens in a new tab)</span>
        </a>{" "}
        or visit{" "}
        <Link to="/" className={inlineLink}>our website</Link> for updates on registration, speakers,
        and more details leading up to the conference.
      </p>
    ),
  },
  {
    title: "Are there any giveaways or prizes at the conference?",
    answer: "Yes, there will be prizes at the event. More information about the conference prizes will be released soon!",
  },
  {
    title: "Will food and beverages be provided?",
    answer: "We aim to provide all our attendees with the best experience possible. Thus, food will be provided at the event.",
  },
  {
    title: "What is the dress code?",
    answer: "Please come dressed in business casual or semi-professional attire, especially because there will be time to network and take LinkedIn headshots!",
  },
];

function FaqTitle() {
  return (
    <div className="relative isolate flex w-fit max-w-full items-center gap-2 pl-3
                    motion-safe:animate-[ldc-about-enter_440ms_ease-out_both]">
      <svg aria-hidden="true" viewBox="0 0 44 68" fill="currentColor"
           className="pointer-events-none absolute left-0 top-1/2 w-[clamp(1.125rem,2.6vw,2.6rem)]
                      -translate-x-[62%] -translate-y-1/2">
        <g className="[&>path]:origin-right [&>path]:[transform-box:fill-box]">
          <path d="M5 2 41 29 1 9Z" className="motion-safe:animate-[ldc-about-ray_260ms_ease-out_95ms_both]" />
          <path d="M3 33 41 47 1 40Z" className="motion-safe:animate-[ldc-about-ray_260ms_ease-out_155ms_both]" />
          <path d="M15 59 42 54 18 66Z" className="motion-safe:animate-[ldc-about-ray_260ms_ease-out_215ms_both]" />
        </g>
      </svg>
      <h1 className={`${display} -rotate-[4deg] text-[clamp(4.25rem,9.3vw,9.5rem)] leading-[.94]
                      tracking-[.025em] text-[var(--ldc-maroon)] [paint-order:stroke_fill]
                      [-webkit-text-stroke:clamp(2px,.27vw,4px)_var(--ldc-ink)]
                      [text-shadow:.025em_.045em_0_var(--ldc-ink)]`}>
        FAQ
      </h1>
      <svg
        aria-hidden="true"
        viewBox="0 0 80 72"
        className="w-[clamp(2.8rem,5.9vw,5.75rem)] shrink-0
                   motion-safe:animate-[ldc-about-star_540ms_90ms_cubic-bezier(.2,.8,.3,1)_both]"
      >
        <g transform="rotate(6 40 34)" fill="var(--ldc-ink)">
          <path d="M12 9h53a6 6 0 0 1 6 6v28a6 6 0 0 1-6 6H43L27 63l2-14H12a6 6 0 0 1-6-6V15a6 6 0 0 1 6-6Z"
                fill="var(--ldc-yellow)" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="24" cy="29" r="3.5" />
          <circle cx="39" cy="29" r="3.5" />
          <circle cx="54" cy="29" r="3.5" />
        </g>
      </svg>
    </div>
  );
}

function Question({ title, answer }) {
  return (
    <details className="group border-b border-b-black/20 border-l-[3px] border-l-transparent
                        open:border-l-[color:var(--ldc-maroon)] open:bg-[#fffbf4]">
      <summary
        className={`${focusRing} group/question flex min-h-14 cursor-pointer list-none items-center justify-between gap-4
                    px-3 py-4 text-base font-semibold leading-snug hover:text-[var(--ldc-maroon)]
                    focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--ldc-maroon)]
                    group-open:text-[var(--ldc-maroon)] sm:px-5 lg:text-lg [&::-webkit-details-marker]:hidden`}
      >
        <span className="min-w-0">{title}</span>
        <span aria-hidden="true" className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full
                                            border border-current text-[var(--ldc-maroon)] motion-safe:transition-shadow
                                            group-hover/question:shadow-[2px_2px_0_var(--ldc-ink)]
                                            group-open:bg-[var(--ldc-yellow)] group-open:text-[var(--ldc-ink)]">
          <span className="absolute h-0.5 w-3 bg-current" />
          <span className="absolute h-3 w-0.5 bg-current group-open:scale-y-0 motion-safe:transition-transform" />
        </span>
      </summary>
      <div className="px-3 pb-5 text-base leading-relaxed text-[#463c3e] sm:pl-5 sm:pr-16">
        {answer}
      </div>
    </details>
  );
}

export default function FAQ() {
  const [showAll, setShowAll] = useState(false);
  const rows = topics.map((topic) => <Question key={topic.title} {...topic} />);

  return (
    <main className="isolate w-full min-w-0 overflow-x-clip bg-[var(--ldc-paper)] text-[var(--ldc-ink)]
                     font-['Moderustic',system-ui,sans-serif] [--ldc-ink:#211a1b]
                     [--ldc-paper:var(--mainbeige,#faf6eb)] [--ldc-maroon:var(--mainmaroon,#780031)]
                     [--ldc-yellow:var(--mainyellow,#ffca38)]">
      <div className={`${gutter} grid items-start gap-y-8 pb-10 pt-8 sm:pb-14 sm:pt-12
                      lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-x-[4vw]`}>
        <header className="min-w-0">
          <FaqTitle />
          <h2 id="faq-questions-heading" className="mt-7 max-w-[25ch] text-2xl font-semibold leading-tight
                                                    sm:text-3xl lg:text-4xl">
            Answers to some of our most frequently asked questions.
          </h2>
          <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#463c3e] lg:text-lg">
            Do you have any questions? Well, we have <strong>Answers!</strong> At least to some of the questions.
          </p>
        </header>

        <section aria-labelledby="faq-questions-heading" className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-x-4 border-b-2 border-[var(--ldc-ink)] pb-1">
            <p role="status" className="text-sm font-medium text-[#594d50]">
              {showAll ? topics.length : initialQuestionCount} of {topics.length} questions
            </p>
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="faq-additional-questions"
              onClick={() => setShowAll((shown) => !shown)}
              className={`${focusRing} inline-flex min-h-11 items-center gap-2 rounded-sm px-1 text-sm
                          font-semibold text-[var(--ldc-maroon)] underline underline-offset-4
                          hover:decoration-2 focus-visible:outline-offset-2`}
            >
              {showAll ? "Show fewer questions" : "Show all questions"}
              <FaChevronDown aria-hidden="true" className={`text-xs motion-safe:transition-transform ${showAll ? "rotate-180" : ""}`} />
            </button>
          </div>
          {rows.slice(0, initialQuestionCount)}
          <div id="faq-additional-questions" hidden={!showAll}>
            {rows.slice(initialQuestionCount)}
          </div>
        </section>
      </div>

      <section
        aria-labelledby="faq-contact-heading"
        className={`${gutter} relative isolate flex flex-col items-start justify-between gap-5 overflow-hidden
                    border-t-2 border-[var(--ldc-ink)] bg-[var(--ldc-maroon)] py-8 text-white
                    sm:py-10 lg:flex-row lg:items-center lg:gap-10`}
      >
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/3 opacity-[.14]
                                           [background-image:radial-gradient(currentColor_2px,transparent_2.5px)]
                                           [background-size:11px_11px] [mask-image:linear-gradient(to_right,transparent,black)]" />
        <div>
          <h2 id="faq-contact-heading" className={`${display} text-[clamp(2.45rem,4.6vw,5rem)] leading-none tracking-[.02em]`}>
            Don't see your question?
          </h2>
          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-white/95">
            Feel free to send us a message on any of our social platforms and we will get back to you as soon as possible!
          </p>
        </div>
        <ul className="flex list-none flex-wrap gap-x-6 gap-y-1">
          {socialLinks.map(({ name, href, Icon }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${focusRing} inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold
                            text-[var(--ldc-yellow)] underline underline-offset-4 hover:decoration-2
                            focus-visible:outline-offset-4`}
              >
                <Icon aria-hidden="true" className="text-lg" />
                {name}<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
