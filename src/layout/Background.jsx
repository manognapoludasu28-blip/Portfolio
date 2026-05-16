const Background = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <div className="absolute inset-0 opacity-60 bg-[radial-gradient(ellipse_72%_42%_at_50%_-10%,rgba(79,139,255,0.08),transparent),radial-gradient(ellipse_54%_36%_at_100%_50%,rgba(139,92,246,0.055),transparent),radial-gradient(ellipse_44%_44%_at_0%_80%,rgba(92,230,255,0.045),transparent)]" />
    <div className="absolute inset-0 bg-grid opacity-[0.03]" />

    <div className="gpu-layer absolute -left-24 -top-32 h-[280px] w-[280px] rounded-full bg-electric/9 blur-[70px] animate-float-slow" />
    <div className="gpu-layer absolute right-[-70px] top-[12%] h-[240px] w-[240px] rounded-full bg-violet/7 blur-[72px] animate-float" />
    <div className="gpu-layer absolute bottom-[-100px] left-[20%] h-[260px] w-[260px] rounded-full bg-cyan/7 blur-[78px] animate-float-slower" />

    <div className="absolute inset-0 bg-gradient-to-b from-graphite/20 via-transparent to-graphite/40" />
  </div>
)

export default Background
