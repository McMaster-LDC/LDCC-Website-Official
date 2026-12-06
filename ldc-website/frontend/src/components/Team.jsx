import teamMembers from "../data/team.json";
import ComingSoon from "./ComingSoon";

const photoUrls = import.meta.glob(
  [
    "/src/assets/{teampfp,TeamPFP}/*.jpg",
    "/src/assets/{teampfp,TeamPFP}/thumbnails/*.jpg",
  ],
  { eager: true, import: "default", query: "?url" },
);

const coChairs = teamMembers.filter(({ position }) => position === "LDC Co-Chair");
const executives = teamMembers.filter(({ position }) => position !== "LDC Co-Chair");
const gutter = "px-[clamp(1.25rem,4.5vw,5rem)]";
const display = "font-['Bangers',Impact,sans-serif] font-normal";

function findPhoto(filename) {
  for (const folder of ["teampfp", "TeamPFP"]) {
    const directory = `/src/assets/${folder}`;
    const url = photoUrls[`${directory}/thumbnails/${filename}`] ?? photoUrls[`${directory}/${filename}`];
    if (url) return url;
  }
  return null;
}

function TeamTitle() {
  return (
    <header className="pb-9 sm:pb-12">
      <div className="relative isolate flex w-fit max-w-full items-center gap-2 pl-3
                      motion-safe:animate-[ldc-about-enter_440ms_ease-out_both]">
        <svg
          aria-hidden="true"
          viewBox="0 0 44 68"
          fill="currentColor"
          className="pointer-events-none absolute left-0 top-1/2 w-[clamp(1.125rem,2.6vw,2.6rem)]
                     -translate-x-[62%] -translate-y-1/2"
        >
          <g className="[&>path]:origin-right [&>path]:[transform-box:fill-box]">
            <path d="M5 2 41 29 1 9Z" className="motion-safe:animate-[ldc-about-ray_260ms_ease-out_95ms_both]" />
            <path d="M3 33 41 47 1 40Z" className="motion-safe:animate-[ldc-about-ray_260ms_ease-out_155ms_both]" />
            <path d="M15 59 42 54 18 66Z" className="motion-safe:animate-[ldc-about-ray_260ms_ease-out_215ms_both]" />
          </g>
        </svg>
        <h1 className={`${display} -rotate-[4deg] text-[clamp(4.25rem,9.3vw,9.5rem)] uppercase
                        leading-[.94] tracking-[.025em] text-[var(--ldc-maroon)] [paint-order:stroke_fill]
                        [-webkit-text-stroke:clamp(2px,.27vw,4px)_var(--ldc-ink)]
                        [text-shadow:.025em_.045em_0_var(--ldc-ink)]`}>
          Team
        </h1>
        <svg
          aria-hidden="true"
          viewBox="0 0 80 72"
          fill="var(--ldc-yellow)"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinejoin="round"
          className="w-[clamp(2.8rem,6vw,5.8rem)] shrink-0
                     motion-safe:animate-[ldc-about-star_540ms_90ms_cubic-bezier(.2,.8,.3,1)_both]"
        >
          <path d="m31 9 7 18 19 6-18 8-6 21-8-20-20-6 19-8Z" />
          <path d="m64 4 3 8 9 3-8 4-3 10-4-9-9-3 9-4Z" />
        </svg>
      </div>
    </header>
  );
}

function MemberCard({ member, featured }) {
  const { name, position, programAndLevel, image, objectPosition } = member;
  const src = findPhoto(image);
  const portraitSize = featured ? "w-48 sm:w-52 xl:w-56" : "w-44 sm:w-48";
  const portraitBackground = featured ? "bg-[var(--ldc-maroon)]" : "bg-purple-950";
  const layout = featured ? "lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] lg:grid-rows-1" : "";

  return (
    <article className={`group grid h-full min-w-0 grid-rows-[auto_1fr] overflow-hidden rounded-lg border-2
                         border-[var(--ldc-ink)] bg-white shadow-[4px_4px_0_var(--ldc-ink)] ${layout}`}>
      <div className={`relative isolate flex min-w-0 items-center justify-center px-3 py-5 sm:py-6 ${portraitBackground}`}>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-30
                     [background-image:radial-gradient(var(--ldc-yellow)_1.5px,transparent_2px)]
                     [background-size:10px_10px] [mask-image:linear-gradient(120deg,transparent_12%,black_90%)]"
        />
        <div className={`${portraitSize} relative grid aspect-square max-w-full place-items-center overflow-hidden
                        rounded-full border-[3px] border-white bg-[var(--ldc-paper)]
                        shadow-[3px_4px_0_var(--ldc-ink)]`}>
          {src ? (
            <img
              src={src}
              alt={name}
              width={featured ? 224 : 192}
              height={featured ? 224 : 192}
              loading={featured ? "eager" : "lazy"}
              decoding="async"
              style={{ objectPosition: objectPosition ?? "50% 65%" }}
              className="absolute inset-0 block h-full w-full object-cover motion-safe:transition-transform
                         motion-safe:duration-200 motion-safe:group-hover:scale-[1.025]"
            />
          ) : (
            <span aria-hidden="true" className={`${display} text-5xl text-[var(--ldc-maroon)]`}>
              {name.trim().split(/\s+/).map((part) => part[0]).join("")}
            </span>
          )}
        </div>
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-1.5 px-4 py-5 sm:px-5 sm:py-6">
        <h3 className={`font-bold leading-tight tracking-tight text-[var(--ldc-ink)]
                        ${featured ? "text-2xl xl:text-3xl" : "text-xl sm:text-2xl"}`}>
          {name}
        </h3>
        <p className="font-semibold leading-snug text-[var(--ldc-maroon)]">{position}</p>
        <p className="text-sm leading-relaxed text-[#51464a]">{programAndLevel}</p>
      </div>
    </article>
  );
}

function TeamSection({ id, title, members, featured = false }) {
  if (!members.length) return null;
  const columns = featured ? "min-[500px]:grid-cols-2" : "min-[500px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  return (
    <section aria-labelledby={id}>
      <div className="flex items-center gap-4 sm:gap-6">
        <h2 id={id} className={`${display} text-left text-[clamp(2.45rem,4.6vw,5rem)] leading-none tracking-[.02em]`}>
          {title}
        </h2>
        <span aria-hidden="true" className="h-px flex-1 bg-black/25" />
      </div>
      <ul className={`mt-5 grid list-none grid-cols-1 gap-5 sm:mt-6 sm:gap-6 ${columns}`}>
        {members.map((member) => (
          <li key={member.name} className="min-w-0">
            <MemberCard member={member} featured={featured} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Team() {
  if (!teamMembers.length) {
    return (
      <ComingSoon
        title="Team"
        description="We're preparing the team page so you can meet the people behind the conference."
        message="Check back soon for updates!"
      />
    );
  }

  return (
    <main className="isolate w-full min-w-0 overflow-x-clip bg-[var(--ldc-paper)] text-[var(--ldc-ink)]
                     font-['Moderustic',system-ui,sans-serif] [--ldc-ink:#211a1b]
                     [--ldc-paper:var(--mainbeige,#faf6eb)] [--ldc-maroon:var(--mainmaroon,#780031)]
                     [--ldc-yellow:var(--mainyellow,#ffca38)]">
      <div className={`${gutter} pb-14 pt-8 sm:pt-12`}>
        <TeamTitle />
        <div className="space-y-10 sm:space-y-14">
          <TeamSection id="co-chairs" title="Co-Chairs" members={coChairs} featured />
          <TeamSection id="executive-team" title="Executive Team" members={executives} />
        </div>
      </div>
    </main>
  );
}



