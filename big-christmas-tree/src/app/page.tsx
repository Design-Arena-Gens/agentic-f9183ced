import Image from "next/image";

const lights = Array.from({ length: 18 });

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(210,173,104,0.12),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(120,95,35,0.2),transparent_55%)] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(210,173,104,0.15),transparent_65%)]" />
        <div className="hero-overlay" />
      </div>

      <header className="relative z-20 flex items-center justify-between px-12 py-10 text-xs uppercase tracking-[0.6em] text-[var(--foreground)]">
        <span className="font-light text-[var(--foreground)]">Big Christmas Tree</span>
        <div className="nav-lights">
          {lights.map((_, index) => (
            <span className="nav-light" key={index} />
          ))}
        </div>
        <span className="font-light text-[var(--accent)]">Noël · XXIII</span>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-6 pb-20">
        <div className="relative flex w-full max-w-5xl justify-center">
          <div className="absolute -top-20 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -rotate-12 rounded-full bg-[radial-gradient(circle,rgba(210,173,104,0.25)_0%,rgba(33,26,11,0)_70%)] blur-3xl opacity-60" />
          <div className="absolute inset-0 mx-auto h-[620px] w-[620px] max-w-full rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,rgba(0,0,0,0)_65%)] blur-3xl opacity-70" />
          <Image
            src="/tree.jpg"
            alt="A luxurious, hyper-realistic Christmas tree adorned with gold ornaments."
            width={1400}
            height={2000}
            priority
            className="relative z-10 h-auto max-h-[84vh] w-auto max-w-full rounded-3xl object-contain shadow-[0_20px_140px_rgba(210,173,104,0.25)]"
          />
        </div>
      </main>
    </div>
  );
}
