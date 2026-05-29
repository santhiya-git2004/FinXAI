export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#020713]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_10%,rgba(56,189,248,0.20),transparent_27%),radial-gradient(circle_at_78%_8%,rgba(167,139,250,0.16),transparent_30%),radial-gradient(circle_at_65%_70%,rgba(16,185,129,0.08),transparent_28%),linear-gradient(135deg,#020713_0%,#061225_44%,#020617_100%)]" />
      <div className="absolute left-1/2 top-0 h-[38rem] w-[58rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute bottom-[-12rem] right-[-8rem] h-[34rem] w-[34rem] rounded-full bg-violet-500/12 blur-3xl" />
      <div className="absolute left-[-10rem] top-[42%] h-[26rem] w-[26rem] rounded-full bg-emerald-400/7 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.032)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.028)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30 [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]" />
      <div className="absolute inset-0 noise opacity-[0.08]" />
    </div>
  );
}
