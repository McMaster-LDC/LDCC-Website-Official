import { useRef, useState } from 'react';
import {
    FaCalendarAlt,
    FaCamera,
    FaChartLine,
    FaChevronLeft,
    FaChevronRight,
    FaClock,
    FaComments,
    FaDownload,
    FaExpandAlt,
    FaExternalLinkAlt,
    FaHandshake,
    FaMapMarkerAlt,
    FaMicrophone,
    FaTimes,
    FaUsers,
} from 'react-icons/fa';
import SpeakersPhoto from '/src/assets/about-img1.png';
import SpeakerPhoto from '/src/assets/about-img2.png';

const conference = {
    isoDate: '2027-01-30',
    time: 'TBD',
    location: 'McMaster University, PGCLL',
};

const eventDate = new Date(conference.isoDate + 'T00:00:00Z');
const dateLabel = eventDate.toLocaleDateString('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
});

const activities = [
    {
        Icon: FaUsers,
        text: 'Networking with colleagues within the McMaster Engineering community, professionals in the field, faculty, and McMaster Engineering alumni',
    },
    {
        Icon: FaMicrophone,
        text: 'Join interactive presentations from professional engineers and subject matter experts',
    },
    {
        Icon: FaChartLine,
        text: 'Learn about the innovative engineering, leadership, and professional development opportunities available to you',
    },
    {
        Icon: FaCamera,
        text: 'Get a LinkedIn headshot taken by a professional photographer!',
    },
    {
        Icon: FaComments,
        text: 'Participate in a panel discussion with McMaster Engineering alumni and industry professionals',
    },
];

const photos = [
    {
        src: SpeakersPhoto,
        alt: 'Speakers at the Leadership Development Conference',
        placement: 'col-start-1 col-end-8 row-start-1 mt-1 -rotate-3',
    },
    {
        src: SpeakerPhoto,
        alt: 'A speaker at the Leadership Development Conference',
        placement: 'col-start-7 col-end-13 row-start-1 z-10 mt-[24%] rotate-[5deg]',
    },
];

const stats = [
    { value: '200+', label: 'Attendees' },
    { value: '5+', label: 'Presentations' },
    { value: '10+', label: 'Organizations' },
    { label: 'Networking Pannels' },
];

const gutter = 'px-[clamp(1.25rem,4.5vw,5rem)]';
const display = "font-['Bangers',Impact,sans-serif] font-normal";
const sectionTitle = `${display} text-[clamp(2.45rem,4.6vw,5rem)] leading-none tracking-[0.02em]`;
const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1266a8]';

function EventDetails() {
    const row = 'flex min-w-0 items-center gap-3 px-4 py-2.5';
    const label = 'block text-xs font-semibold uppercase tracking-wide text-[var(--ldc-maroon)]';

    return (
        <div
            aria-label="Event details"
            role="group"
            className="mt-5 grid rounded-lg border border-[var(--ldc-maroon)] bg-[#fffbf4]
                       xl:grid-cols-[minmax(10rem,2fr)_minmax(0,3fr)]"
        >
            <div
                className={`${focusRing} relative flex items-center gap-3 rounded-t-md
                    bg-[var(--ldc-yellow)] px-4 py-3 text-left
                    focus-visible:z-10 xl:rounded-l-md xl:rounded-tr-none`}
            >
                <FaCalendarAlt aria-hidden="true" className="shrink-0 text-xl" />
                <span>
                    <span className={label}>Date</span>
                    <time dateTime={conference.isoDate} className="block text-base font-bold leading-tight">
                        {dateLabel}
                    </time>
                </span>
            </div>

            <div className="min-w-0 divide-y divide-black/15">
                <div className={row}>
                    <FaClock aria-hidden="true" className="shrink-0 text-[var(--ldc-maroon)]" />
                    <div>
                        <span className={label}>Timings</span>
                        <span className="block text-sm font-semibold">{conference.time}</span>
                    </div>
                </div>

                <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(conference.location)}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Location: ${conference.location}. Open in Google Maps`}
                    className={`${row} ${focusRing} group relative rounded-b-md hover:bg-[#fff0c5]
                        focus-visible:z-10 xl:rounded-bl-none`}
                >
                    <FaMapMarkerAlt aria-hidden="true" className="shrink-0 text-[var(--ldc-maroon)]" />
                    <span className="min-w-0">
                        <span className={label}>Location</span>
                        <span className="block text-sm font-semibold group-hover:underline">
                            {conference.location}
                        </span>
                    </span>
                    <FaExternalLinkAlt
                        aria-hidden="true"
                        className="ml-auto shrink-0 text-xs text-[var(--ldc-maroon)]"
                    />
                </a>
            </div>
        </div>
    );
}

function PhotoGallery() {
    const dialog = useRef(null);
    const [index, setIndex] = useState(0);
    const control = `${focusRing} grid h-11 w-11 cursor-pointer place-items-center rounded-full
        bg-[#403438] text-white hover:bg-[var(--ldc-yellow)] hover:text-black`;

    function openPhoto(photoIndex) {
        setIndex(photoIndex);
        dialog.current.showModal();
    }

    function step(direction) {
        setIndex(current => (current + direction + photos.length) % photos.length);
    }

    function onKeyDown(event) {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            step(event.key === 'ArrowLeft' ? -1 : 1);
        }
    }

    return (
        <div className="relative isolate mx-auto grid w-full max-w-[40rem] grid-cols-12 items-start
                        px-2 py-4 md:col-start-2 md:row-start-1 md:self-center md:px-4 md:py-8">
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[5%_2%_0_4%] -z-10 text-[var(--ldc-maroon)] opacity-30
                           [background-image:radial-gradient(currentColor_2.25px,transparent_2.8px)]
                           [background-size:11px_11px] [mask-image:radial-gradient(ellipse,#000_30%,transparent_73%)]"
            />

            {photos.map((photo, photoIndex) => (
                <button
                    type="button"
                    key={photo.src}
                    onClick={() => openPhoto(photoIndex)}
                    aria-label={`Enlarge photo: ${photo.alt}`}
                    aria-haspopup="dialog"
                    title="Enlarge photo"
                    className={`${photo.placement} ${focusRing} group relative block w-full min-w-0 cursor-zoom-in
                        border border-black/30 bg-[#fffdf7] p-1.5 pb-3 shadow-[1px_7px_17px_-8px_#382e2b80]
                        hover:z-20 focus-visible:z-20 motion-safe:transition-transform motion-safe:duration-200
                        motion-safe:hover:-translate-y-1 motion-safe:hover:rotate-0`}
                >
                    <img
                        src={photo.src}
                        alt=""
                        decoding="async"
                        className="block aspect-[4/5] w-full object-cover object-[50%_35%]"
                    />
                    <span className="absolute bottom-5 left-3 grid h-8 w-8 place-items-center rounded-full
                                     bg-[#fffdf7] text-xs text-[var(--ldc-ink)] shadow group-hover:bg-[var(--ldc-yellow)]">
                        <FaExpandAlt aria-hidden="true" />
                    </span>
                </button>
            ))}

            <dialog
                ref={dialog}
                aria-label="Conference photos"
                onKeyDown={onKeyDown}
                onClick={event => {
                    if (event.target === event.currentTarget) dialog.current.close();
                }}
                className="fixed inset-0 m-auto max-h-[94dvh] w-[min(92vw,64rem)] max-w-[94vw]
                           rounded-xl border border-white/20 bg-[#21191c] p-0 text-white shadow-2xl
                           backdrop:bg-black/80 motion-safe:open:animate-[ldc-about-enter_180ms_ease-out_both]"
            >
                <div className="relative p-2 sm:p-3">
                    <button
                        type="button"
                        onClick={() => dialog.current.close()}
                        aria-label="Close photo"
                        className={`${control} absolute right-4 top-4 z-10 border border-white/40`}
                    >
                        <FaTimes aria-hidden="true" />
                    </button>

                    <img
                        src={photos[index].src}
                        alt={photos[index].alt}
                        className="block h-[min(68dvh,46rem)] w-full object-contain"
                    />

                    <div className="mt-2 flex items-center justify-center gap-5">
                        <button
                            type="button"
                            className={control}
                            aria-label="Previous photo"
                            onClick={() => step(-1)}
                        >
                            <FaChevronLeft aria-hidden="true" />
                        </button>
                        <output aria-live="polite" aria-atomic="true" className="text-sm tabular-nums">
                            {index + 1} / {photos.length}
                        </output>
                        <button
                            type="button"
                            className={control}
                            aria-label="Next photo"
                            onClick={() => step(1)}
                        >
                            <FaChevronRight aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </dialog>
        </div>
    );
}

export default function About() {
    return (
        <main
            className="isolate w-full min-w-0 overflow-x-clip bg-[var(--ldc-paper)] text-[var(--ldc-ink)]
                       font-['Moderustic',system-ui,sans-serif] [--ldc-ink:#211a1b]
                       [--ldc-paper:var(--mainbeige,#faf6eb)] [--ldc-maroon:var(--mainmaroon,#780031)]
                       [--ldc-yellow:var(--mainyellow,#ffca38)]"
        >
            <header className={`${gutter} grid items-center gap-y-5 pt-8 sm:pt-12
                md:grid-cols-[minmax(0,1.12fr)_minmax(0,.88fr)] md:gap-x-[4vw] md:gap-y-8`}>
                <div className="min-w-0 md:col-start-1 md:row-start-1">
                    <div className="relative isolate flex w-fit items-center pl-3
                                    motion-safe:animate-[ldc-about-enter_440ms_ease-out_both]">
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 44 68"
                            fill="currentColor"
                            className="pointer-events-none absolute left-0 top-1/2 w-[clamp(1.125rem,2.6vw,2.6rem)]
                                    -translate-x-[62%] -translate-y-1/2 text-[var(--ldc-ink)]"
                        >
                            <path
                                d="M5 2 41 29 1 9Z"
                                className="origin-right [transform-box:fill-box] motion-safe:animate-[ldc-about-ray_260ms_ease-out_95ms_both]"
                            />
                            <path
                                d="M3 33 41 47 1 40Z"
                                className="origin-right [transform-box:fill-box] motion-safe:animate-[ldc-about-ray_260ms_ease-out_155ms_both]"
                            />
                            <path
                                d="M15 59 42 54 18 66Z"
                                className="origin-right [transform-box:fill-box] motion-safe:animate-[ldc-about-ray_260ms_ease-out_215ms_both]"
                            />
                        </svg>

                        <h1 className={`${display} relative z-10 -rotate-[4deg]
                            text-[clamp(4.25rem,9.3vw,9.5rem)] uppercase leading-[.94] tracking-[.025em]
                            text-[var(--ldc-maroon)] [paint-order:stroke_fill]
                            [-webkit-text-stroke:clamp(2px,.27vw,4px)_var(--ldc-ink)]
                            [text-shadow:.025em_.045em_0_var(--ldc-ink)]`}>
                            About
                        </h1>

                        <svg
                            aria-hidden="true"
                            viewBox="0 0 112 112"
                            className="-ml-2 w-[clamp(2.8rem,6.8vw,6.7rem)] shrink-0 sm:-ml-4
                                       motion-safe:animate-[ldc-about-star_540ms_90ms_cubic-bezier(.2,.8,.3,1)_both]"
                        >
                            <path
                                d="m55 5 9 26 24-17-6 28 25 2-20 17 18 19-28-2-1 27-20-19-17 20-3-27-26 10 12-26L3 52l26-10-8-25 23 13Z"
                                fill="var(--ldc-yellow)"
                                stroke="var(--ldc-ink)"
                                strokeWidth="4"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>

                    <h2 className="mt-7 text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl">
                        McMaster's Annual Leadership Development Conference '27
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-[#463c3e] lg:text-lg">
                        <strong className="font-semibold">
                            Join McMaster University's annual student run engineering conference featuring trailblazing speakers from industry, networking opportunities, Linkedin headshots, and more!
                        </strong>
                    </p>

                    <EventDetails />
                </div>

                <PhotoGallery />
            </header>

            <div className={`${gutter} pb-8 pt-4 md:pb-12 md:pt-6`}>
                <div className="grid gap-4 border-t border-black/20 pt-6 text-base leading-relaxed text-[#463c3e] lg:text-lg">
                    <p>
                        The Leadership Development Conference aims to empower and equip students with leadership skills you will need to be successful in your academic and professional journey. Leadership plays a vital role in group settings, holding yourself accountable and others accountable for their work, learning from failure, and taking charge of your growth.
                    </p>
                    <p>
                        Through sessions focused on teambuilding, personal branding, and the opportunity to hear from professionals in your dream careers, LDC has the potential to change your engineering trajectory (for good) and open new doors!
                    </p>
                </div>
            </div>

            <p className={`${gutter} relative isolate overflow-hidden bg-purple-950 py-7 text-white sm:py-10`}>
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/3 opacity-20
                               [background-image:radial-gradient(white_2.5px,transparent_3px)] [background-size:11px_11px]
                               [mask-image:linear-gradient(to_right,transparent,#000)]"
                />
                <span className="block text-sm font-medium sm:text-base">This year, the theme is</span>{' '}
                <strong className={`${display} mt-1 block text-[clamp(2.1rem,5.1vw,5.65rem)] leading-[1.08] tracking-[.015em]`}>
                    Becoming Boundless Through Leadership
                </strong>
            </p>

            <section aria-labelledby="ldc-program-heading" className={`${gutter} py-10 sm:py-14`}>
                <h2 id="ldc-program-heading" className={sectionTitle}>What to expect!</h2>
                <ul className="mt-6 grid list-none gap-x-[4vw] md:grid-cols-2">
                    {activities.map(({ Icon, text }) => (
                        <li key={text} className="flex items-start gap-4 border-t border-black/20 py-5">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--ldc-yellow)] text-lg">
                                <Icon aria-hidden="true" />
                            </span>
                            <strong className="self-center text-base font-semibold leading-relaxed lg:text-lg">
                                {text}
                            </strong>
                        </li>
                    ))}
                </ul>
            </section>

            <section
                aria-labelledby="ldc-history-heading"
                className={`${gutter} relative isolate overflow-hidden border-t-4 border-[var(--ldc-ink)]
                    bg-[var(--ldc-maroon)] py-9 text-white sm:py-12`}
            >
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-2/5 opacity-25
                               [background-image:radial-gradient(#3c0915_2.5px,transparent_3px)]
                               [background-size:12px_12px] [mask-image:linear-gradient(to_right,transparent,#000)]"
                />

                <h2 id="ldc-history-heading" className={sectionTitle}>Previously we had...</h2>

                <ul className="mt-6 grid list-none grid-cols-2 gap-px border border-white/40 bg-white/40 md:grid-cols-4">
                    {stats.map(({ value, label }) => (
                        <li
                            key={label}
                            className="flex min-w-0 flex-col justify-center gap-2 bg-[#500020] px-3 py-4 sm:px-6 sm:py-6"
                        >
                            {value ? (
                                <strong className={`${display} text-[clamp(2.75rem,5.5vw,5.5rem)] leading-none text-[var(--ldc-yellow)]`}>
                                    {value}
                                </strong>
                            ) : (
                                <FaHandshake
                                    aria-hidden="true"
                                    className="h-[clamp(2.75rem,5.5vw,5.5rem)] w-auto self-start text-[var(--ldc-yellow)]"
                                />
                            )}{' '}
                            <span className="text-sm font-semibold sm:text-base">{label}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}
