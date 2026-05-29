import { AmbientBackground } from "@/features/landing/ambient-background";

export default function Loading() {
  return (
    <>
      <AmbientBackground />
      <div className="grid min-h-screen place-items-center px-6">
        <div className="w-full max-w-md rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-2xl">
          <div className="mb-6 h-10 w-10 rounded-2xl bg-cyan-300/20" />
          <div className="h-4 w-2/3 rounded-full bg-white/15" />
          <div className="mt-4 h-3 w-full rounded-full bg-white/10" />
          <div className="mt-3 h-3 w-4/5 rounded-full bg-white/10" />
          <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-cyan-300/70" />
          </div>
        </div>
      </div>
    </>
  );
}
