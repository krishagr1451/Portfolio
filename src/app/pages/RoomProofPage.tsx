import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, MapPin, ShieldCheck, Wallet, Users } from "lucide-react";
import logo from "../../assets/46a5b19d189626a606e954cf6435ae16ff86fc69.png";

const researchStats = [
  { value: "29", label: "Survey responses", detail: "Breadth across student search behaviour" },
  { value: "9", label: "Interviews", detail: "Three sets of semi-structured conversations" },
  { value: "27", label: "Probe kits", detail: "22 full responses and 5 partial" },
];

const designPrinciples = [
  {
    title: "Show the total, not just rent",
    text: "Separate upfront costs from monthly costs, including deposit, brokerage, utilities, food, and maintenance.",
    icon: Wallet,
  },
  {
    title: "Make trust visible",
    text: "Bring resident and senior evidence, written rules, and verification details closer to the listing decision.",
    icon: ShieldCheck,
  },
  {
    title: "Keep the college close",
    text: "Make walking distance, commute time, and neighbourhood context part of the shortlist, not an afterthought.",
    icon: MapPin,
  },
];

const funnel = [
  { stage: "Heard about", count: 280, percent: 100 },
  { stage: "Shortlisted", count: 117, percent: 42 },
  { stage: "Called", count: 94, percent: 34 },
  { stage: "Visited", count: 63, percent: 22 },
  { stage: "Chosen", count: 18, percent: 6 },
];

export default function RoomProofPage() {
  const figmaUrl = "https://www.figma.com/design/yUZIq6DlZ9XnvJFY0hy6lQ/RoomProof?node-id=0-1&t=ykGPIIbo5EBSeXLF-0";

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5 sm:px-10 lg:px-16">
          <a href="/" className="group inline-flex items-center gap-3">
            <img src={logo} alt="Krish Agrawal logo" className="h-10 w-auto sm:h-12" />
            <span className="text-sm font-semibold text-zinc-300 transition-colors group-hover:text-white">Portfolio</span>
          </a>
          <a href="/projects" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            All projects
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-6 py-12 sm:px-10 lg:px-16">
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">UX research · Figma concept · Team project</p>
            <h1 className="text-5xl font-bold text-white sm:text-6xl">RoomProof</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
              Helping students build a trustworthy shortlist of off-campus accommodation near college, before spending time, travel, or money on a visit.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a href={figmaUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:from-cyan-500 hover:to-blue-500">
                Open Figma file <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#research" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-cyan-500/50 hover:text-white">
                Explore the research
              </a>
            </div>
            <p className="text-sm text-zinc-500">UI UX ISE 2 · Student accommodation around Andheri, Juhu, and Versova · December 2026</p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(145deg,rgba(8,47,73,0.68),rgba(8,15,28,0.96)_55%,rgba(2,6,23,0.98))] p-6 sm:p-8">
            <div className="absolute -right-14 -top-14 h-48 w-48 rounded-full border border-cyan-300/10" />
            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">The research signal</p>
                  <h2 className="mt-2 text-xl font-semibold text-white">A hard search, with the truth arriving late</h2>
                </div>
                <Users className="h-6 w-6 shrink-0 text-cyan-200" />
              </div>
              <div className="mt-7 space-y-4">
                {funnel.map((item) => (
                  <div key={item.stage} className="grid grid-cols-[94px_1fr_44px] items-center gap-3 text-sm">
                    <span className="text-zinc-300">{item.stage}</span>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: `${item.percent}%` }} />
                    </div>
                    <span className="text-right font-medium tabular-nums text-white">{item.count}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="text-4xl font-semibold text-white">6%</div>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">of options heard about became a chosen home in the probe funnel (23 explorers).</p>
              </div>
            </div>
          </div>
        </motion.section>

        <section id="research" className="scroll-mt-24 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Research foundation</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Start with how students actually search</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-zinc-300">
              The team combined survey breadth, interviews, and a nine-chapter cultural probe to understand discovery, trust, trade-offs, move-in costs, and the emotional journey.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {researchStats.map((stat, index) => (
              <motion.article key={stat.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-3xl font-semibold text-white">{stat.value}</div>
                <h3 className="mt-2 font-semibold text-cyan-200">{stat.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{stat.detail}</p>
              </motion.article>
            ))}
          </div>
          <p className="text-xs leading-relaxed text-zinc-500">Probe counts are reported with their own sample sizes. The funnel data covers 23 explorers; the probe included 22 completed and 5 partial kits.</p>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">Problem framing</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Finding a room isn’t the same as knowing it’s right.</h2>
            <p className="mt-4 leading-relaxed text-zinc-300">
              Students piece together details from friends, seniors, brokers, WhatsApp, Maps, calls, and in-person visits. Availability, real condition, safety, and the full cost often become clear only after time and effort have already been spent.
            </p>
            <div className="mt-6 rounded-xl border-l-2 border-cyan-400 bg-cyan-400/5 p-4 text-sm leading-relaxed text-zinc-200">
              How might we help students build a trustworthy shortlist with current availability, full costs, and evidence from people who have lived there?
            </div>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">The money reveal</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">The move-in bill can be 3.2× monthly rent.</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { amount: "₹11,500", label: "Median advertised rent / month" },
                { amount: "₹40,125", label: "Median move-in bill" },
                { amount: "₹8,500", label: "Median brokerage among payers" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <div className="text-xl font-semibold text-white">{item.amount}</div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-zinc-500">From the probe report: median move-in bill n=22; 11 of 22 paid brokerage. Amounts are self-reported.</p>
          </article>
        </section>

        <section className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Design direction</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Reduce guesswork before the visit</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {designPrinciples.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <motion.article key={principle.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <div className="inline-flex rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-200"><Icon className="h-5 w-5" /></div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{principle.text}</p>
                </motion.article>
              );
            })}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Show when a vacancy was last confirmed, and let filled listings expire.",
              "Support visits with a checklist for the room, building, and neighbourhood.",
              "Compare shortlisted options in one consistent format.",
              "Make listings easy to share into the peer channels students already use.",
            ].map((item, index) => (
              <div key={item} className="flex gap-3 rounded-xl border border-white/10 bg-black/20 p-4">
                <span className="text-sm font-semibold text-cyan-300">0{index + 1}</span>
                <p className="text-sm leading-relaxed text-zinc-300">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">Research takeaways</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
              <li><strong className="text-white">People are the trust layer.</strong> 14 of 27 began with friends, seniors, or family; current tenants and seniors were common verification sources.</li>
              <li><strong className="text-white">Cost surprises cause drop-off.</strong> Hidden fees were the most common reason options were rejected across the funnel.</li>
              <li><strong className="text-white">The visit still matters.</strong> Room condition, dampness, cleanliness, and the street are difficult to assess from listing photos.</li>
            </ul>
          </article>
          <article className="rounded-2xl border border-amber-300/15 bg-amber-300/5 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">What comes next</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              This is a research-led design direction, not a validated housing marketplace. The report recommends testing low-fidelity total-cost, vacancy freshness, and comparison screens with 5–8 students, then checking feasibility with accommodation providers.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-zinc-500">Study limitations: small, single-college sample; some probe kits were partial; money values were self-reported. Findings guide further testing and should not be read as population-wide rates.</p>
          </article>
        </section>

        <section className="flex flex-col gap-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">Team project · UI UX ISE 2</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Explore RoomProof in Figma</h2>
            <p className="mt-2 text-sm text-zinc-400">Research repository and prototype direction, December 2026.</p>
          </div>
          <a href={figmaUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300">
            Open Figma <ArrowUpRight className="h-4 w-4" />
          </a>
        </section>
      </main>
    </div>
  );
}
