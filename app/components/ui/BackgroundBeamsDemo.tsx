import { BackgroundBeams } from "./background-beams";

export function BackgroundBeamsDemo() {
  return (
    <div className="h-[30rem] w-full rounded-md bg-neutral-950 relative flex flex-col items-center justify-center antialiased">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="relative z-10 text-2xl sm:text-3xl md:text-5xl lg:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 text-center font-sans font-bold leading-tight">
          Learn Smarter, Quiz Better – Powered by AI.
        </h1>
      </div>
      <BackgroundBeams />
    </div>
  );
}
