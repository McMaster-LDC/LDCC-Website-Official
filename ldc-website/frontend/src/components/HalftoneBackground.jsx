export default function HalftoneBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-60
                 [background-image:radial-gradient(#211a1b_2px,transparent_3px)]
                 [background-size:11px_11px]
                 [mask-image:linear-gradient(120deg,#000,transparent_55%,#000)]"
    />
  );
}
