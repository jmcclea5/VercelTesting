
import { ArrowRight, BarChart3, BrainCircuit, ShieldCheck, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090f] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-6">
        <div className="flex items-center gap-3 font-semibold">
          <div className="rounded-lg bg-white p-2 text-black">
            <Zap size={20} />
          </div>
          Vercel Value Advisor
        </div>

        <div className="hidden gap-8 text-sm text-gray-400 md:flex">
          <a href="#how-it-works">How It Works</a>
          <a href="#value">Why Vercel</a>
          <a href="#about">About</a>
        </div>

        <a
          href="#how-it-works"
          className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black"
        >
          Explore the Concept
        </a>
      </nav>

      <section className="mx-auto max-w-6xl px-8 py-32 text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
          <BrainCircuit size={16} />
          Infrastructure Intelligence
        </div>

        <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Is your infrastructure built for where your business is going?
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-400">
          Understand your infrastructure costs, uncover opportunities
          for optimization, and discover how Vercel can help your
          team scale with confidence.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#how-it-works"
            className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-black hover:bg-gray-200"
          >
            Explore the Concept <ArrowRight size={18} />
          </a>
          <a
            href="#value"
            className="rounded-lg border border-white/20 px-6 py-3 font-semibold hover:bg-white/5"
          >
            Learn More
          </a>
        </div>
      </section>

      <section id="how-it-works" className="border-t border-white/10 px-8 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">
              The opportunity
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Make infrastructure a competitive advantage.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              Better infrastructure decisions start with understanding
              what you have today and where you want to go tomorrow.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Feature
              icon={<BarChart3 size={26} />}
              title="Understand Your Costs"
              description="Evaluate existing hosting, cloud infrastructure, and operational spending."
            />
            <Feature
              icon={<BrainCircuit size={26} />}
              title="Identify Opportunities"
              description="Use AI to uncover optimization opportunities and infrastructure improvements."
            />
            <Feature
              icon={<ShieldCheck size={26} />}
              title="Build Your Business Case"
              description="Compare potential costs, assess migration risks, and model future growth."
            />
          </div>
        </div>
      </section>

      <section id="value" className="border-t border-white/10 px-8 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold">
            Infrastructure should accelerate innovation, not slow it down.
          </h2>
          <p className="mt-6 leading-relaxed text-gray-400">
            Explore how Vercel can help organizations simplify
            infrastructure, improve developer productivity, and
            deliver better digital experiences.
          </p>
        </div>
      </section>

      <footer id="about" className="border-t border-white/10 px-8 py-10 text-center text-sm text-gray-500">
        Vercel Value Advisor · Independent project concept
      </footer>
    </main>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
      <div className="mb-5 text-purple-400">{icon}</div>
      <h3 className="mb-3 text-xl font-semibold">{title}</h3>
      <p className="leading-relaxed text-gray-400">{description}</p>
    </div>
  );
}
