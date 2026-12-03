export function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img src="/terrier-mark.svg" alt="" width={44} height={44} />
      <span className="flex flex-col items-start text-foreground">
        <span className="font-display text-2xl font-black italic leading-none tracking-tight">TERRIER</span>
        <span className="mt-1 border-l-4 border-primary pl-2 font-sans text-[0.58rem] font-bold leading-none tracking-[0.32em]">CYCLES</span>
      </span>
    </span>
  );
}
