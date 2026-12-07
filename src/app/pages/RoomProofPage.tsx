import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, MapPin, ShieldCheck, Wallet, Users } from "lucide-react";
import logo from "../../assets/46a5b19d189626a606e954cf6435ae16ff86fc69.png";

const researchStats = [
  { value: "29", label: "Survey responses", detail: "Breadth across student search behaviour" },
  { value: "9", label: "Interviews", detail: "Three sets of semi-structured conversations" },
  { value: "5", label: "Verified probe responses", detail: "Repository count after excluding duplicates and simulated rows" },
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

const researchSignals = [
  { label: "Rent matters", value: 72 },
  { label: "Distance matters", value: 72 },
  { label: "Friends / classmates", value: 66 },
  { label: "Accommodation apps", value: 10 },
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
                  <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">Survey · n=29</p>
                  <h2 className="mt-2 text-xl font-semibold text-white">People first. Rent and distance lead.</h2>
                </div>
                <Users className="h-6 w-6 shrink-0 text-cyan-200" />
              </div>
              <div className="mt-7 space-y-4">
                {researchSignals.map((item) => (
                  <div key={item.label} className="grid grid-cols-[130px_1fr_42px] items-center gap-3 text-sm">
                    <span className="text-zinc-300">{item.label}</span>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: `${item.value}%` }} />
                    </div>
                    <span className="text-right font-medium tabular-nums text-white">{item.value}%</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="text-4xl font-semibold text-white">68%</div>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">of the 25 survey respondents who searched took more than a week to find accommodation.</p>
              </div>
            </div>
          </div>
        </motion.section>

        <section id="research" className="scroll-mt-24 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Research foundation</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Start with how students actually search</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-zinc-300">
              The team combined a 29-response survey, nine semi-structured interviews, a cultural-probe pilot, and secondary research to understand discovery, trust, trade-offs, and move-in costs.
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
          <div className="rounded-xl border border-amber-300/20 bg-amber-300/5 p-4 text-sm leading-relaxed text-zinc-300"><strong className="text-amber-200">Probe data needs reconciliation.</strong> The repository reports five genuine responses after excluding simulated rows; the separate probe report presents 27 participants. Probe-derived figures are not used as population-level claims here. See both source PDFs below and reconcile against the raw export before final assessment.</div>
        </section>

        <section className="space-y-6">
          <div><p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Process journey</p><h2 className="mt-2 text-3xl font-semibold text-white">Evidence → decisions → prototype</h2></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["01 · Research", "Survey, interviews, cultural probe, and secondary sources."],
              ["02 · Synthesize", "Affinity themes, empathy map, personas, and current journey."],
              ["03 · Define", "Evidence-backed POV, HMW questions, scope, and product epics."],
              ["04 · Design", "Core task flow, screen hierarchy, reusable UI kit, and tokens."],
              ["05 · Prototype", "Interactive front-end, Figma handoff, and usability task plan."],
            ].map(([step, description]) => <article key={step} className="rounded-xl border border-white/10 bg-white/5 p-4"><h3 className="text-sm font-bold text-cyan-200">{step}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-300">{description}</p></article>)}
          </div>
          <p className="text-xs leading-relaxed text-zinc-500">The observation logbook is prepared, but live observation sessions are still pending; the journey below reflects participant-reported behaviour.</p>
        </section>

        <section className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">People & synthesis</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Two needs inside one housing search</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-zinc-300">Personas are composite archetypes grounded in the survey, interviews, and probe repository; they are not individual participants.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Primary persona · newcomer</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">Riya</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">First-year student arriving from another city, with no senior network nearby. Family helps decide and pay.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div><h4 className="text-sm font-semibold text-white">Goals</h4><p className="mt-1 text-sm leading-relaxed text-zinc-300">Find a safe place near college, know the real cost, and avoid a risky payment.</p></div>
                <div><h4 className="text-sm font-semibold text-white">Pain points</h4><p className="mt-1 text-sm leading-relaxed text-zinc-300">Stale vacancies, photo mismatch, token pressure, and too many separate calls.</p></div>
              </div>
              <blockquote className="mt-5 border-l-2 border-cyan-400 pl-4 text-sm italic text-zinc-300">“...instead of depending on random luck or seniors.”<span className="mt-1 block text-xs not-italic text-zinc-500">Interview · request for an official student housing list</span></blockquote>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Secondary persona · switcher</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">Kunal</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">Second- or third-year student in a shared flat, with some friends and seniors to ask.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div><h4 className="text-sm font-semibold text-white">Goals</h4><p className="mt-1 text-sm leading-relaxed text-zinc-300">Move to better value without losing a short commute or predictable monthly costs.</p></div>
                <div><h4 className="text-sm font-semibold text-white">Pain points</h4><p className="mt-1 text-sm leading-relaxed text-zinc-300">Inconsistent details across chats and calls, brokerage, and surprises after moving.</p></div>
              </div>
              <blockquote className="mt-5 border-l-2 border-cyan-400 pl-4 text-sm italic text-zinc-300">“I have to collect information separately from calls, WhatsApp messages and visits.”<span className="mt-1 block text-xs not-italic text-zinc-500">Interview participant</span></blockquote>
            </article>
          </div>
          <article className="grid gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 md:grid-cols-4">
            <div><h3 className="text-sm font-bold uppercase tracking-wide text-cyan-200">Says</h3><p className="mt-2 text-sm leading-relaxed text-zinc-300">“I wanted to know the total monthly expense instead of just the rent.”</p></div>
            <div><h3 className="text-sm font-bold uppercase tracking-wide text-cyan-200">Thinks</h3><p className="mt-2 text-sm leading-relaxed text-zinc-300">Is it actually vacant? Will the room match the photos? Is this token request normal?</p></div>
            <div><h3 className="text-sm font-bold uppercase tracking-wide text-cyan-200">Does</h3><p className="mt-2 text-sm leading-relaxed text-zinc-300">Asks peers, checks listings and Maps, visits, then calls a current tenant.</p></div>
            <div><h3 className="text-sm font-bold uppercase tracking-wide text-cyan-200">Feels</h3><p className="mt-2 text-sm leading-relaxed text-zinc-300">Uncertain when sources disagree; pressured when vacancies or payment deadlines feel urgent.</p></div>
          </article>
        </section>

        <section className="space-y-6">
          <div><p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Current-state journey</p><h2 className="mt-2 text-3xl font-semibold text-white">Truth arrives after effort</h2></div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["01 · Need", "Sets budget and target area", "Doesn’t know where students usually stay", "College-area guide"],
              ["02 · Discover", "Asks friends, seniors, WhatsApp, Maps, brokers", "Options scattered; vacancies may already be filled", "Shareable student listings"],
              ["03 · Shortlist", "Filters by rent, distance, and facilities", "Headline rent hides full cost", "Standard total-cost view"],
              ["04 · Verify", "Calls, checks Maps, asks a resident", "Availability, photos, and claims are uncertain", "Freshness + resident evidence"],
              ["05 · Visit", "Checks room, building, and street", "Travel takes time; problems surface late", "Visit planner and checklist"],
              ["06 · Compare", "Uses screenshots, chats, and memory", "No common format for options", "Side-by-side comparison"],
              ["07 · Decide / pay", "Negotiates rent, deposit, brokerage", "Payment pressure and unclear written terms", "Pre-payment safety checklist"],
              ["08 · Move in", "Learns daily rules and routines", "Roommates, food, and conditions can differ", "Resident feedback loop"],
            ].map(([stage, action, pain, opportunity]) => (
              <article key={stage} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <h3 className="text-sm font-bold text-white">{stage}</h3><p className="mt-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">Action</p><p className="mt-1 text-sm leading-relaxed text-zinc-300">{action}</p><p className="mt-3 text-xs font-semibold uppercase tracking-wide text-rose-300">Friction</p><p className="mt-1 text-sm leading-relaxed text-zinc-300">{pain}</p><p className="mt-3 text-xs font-semibold uppercase tracking-wide text-cyan-200">Opportunity</p><p className="mt-1 text-sm leading-relaxed text-zinc-300">{opportunity}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">Prototype user flow</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">From a need to a safer decision</h2>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {["Set budget + commute", "Browse nearby", "Inspect cost + proof", "Shortlist", "Compare", "Plan visit", "Check terms", "Decide"].map((step, index) => <span key={step} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-xs font-medium text-zinc-200">{step}{index < 7 ? <span aria-hidden="true" className="text-cyan-300">→</span> : null}</span>)}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-zinc-400">The prototype demonstrates search filters, cost breakdowns, saved options, comparison, and a visit/payment checklist using fictional sample listings.</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">Product epics</p>
            <div className="mt-4 space-y-4">
              {[
                ["EPIC 01 · Discover", "Find options close to one college; filter by budget, room type, and commute."],
                ["EPIC 02 · Trust", "See vacancy freshness, resident evidence, and clear listing provenance."],
                ["EPIC 03 · Understand cost", "Compare upfront and recurring costs before arranging a visit."],
                ["EPIC 04 · Compare & visit", "Shortlist options, compare essentials, and use an on-site checklist."],
                ["EPIC 05 · Decide safely", "Review written terms and payment-safety prompts before committing."],
              ].map(([title, copy]) => <div key={title} className="border-b border-white/10 pb-3 last:border-0 last:pb-0"><h3 className="text-sm font-bold text-white">{title}</h3><p className="mt-1 text-sm leading-relaxed text-zinc-400">{copy}</p></div>)}
            </div>
          </article>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Secondary research</p><h2 className="mt-2 text-2xl font-semibold text-white">Context beyond the primary sample</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">Public discussions and external reporting provide context, not prevalence estimates.</p></div><span className="text-xs text-zinc-500">Anecdotal / supporting evidence</span></div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Mumbai PG scam account · Reddit, 2024", "https://www.reddit.com/r/mumbai/comments/1ej1a3w/"],
              ["PG visit-deposit discussion · Reddit, 2022", "https://www.reddit.com/r/mumbai/comments/vvkyog/"],
              ["PG legitimacy discussion · Reddit, 2025", "https://www.reddit.com/r/mumbai/comments/1l1e1lo/"],
              ["Upfront relocation cost example · Reddit, 2026", "https://www.reddit.com/r/mumbai/comments/1w77q7f/"],
              ["PG search trust study · InstaDwell, 2026", "https://instadwell.com/blog/pg-mirage-india-google-reviews-vs-reality-pg-search-2026"],
              ["Mumbai college hostel capacity · Mid-day, 2026", "https://www.mid-day.com/mumbai/mumbai-news/article/mumbais-nair-dental-college-seeks-bmc-land-as-haji-ali-hostel-to-house-only-110-of-450-students-23650183"],
            ].map(([title, url]) => <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm font-medium text-zinc-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200">{title}<ArrowUpRight className="ml-2 inline h-4 w-4" /></a>)}
          </div>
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
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">Cost clarity</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Rent is only one part of the decision.</h2>
            <p className="mt-4 leading-relaxed text-zinc-300">Survey respondents raised deposits and extra charges; interviews asked for the actual monthly expense, not just the headline rent. RoomProof makes upfront and recurring costs visible together.</p>
            <blockquote className="mt-5 rounded-xl border-l-2 border-cyan-400 bg-black/20 p-4 text-sm italic leading-relaxed text-zinc-200">“I wanted to know the total monthly expense instead of just the rent.”<span className="mt-2 block text-xs not-italic text-zinc-500">Interview participant</span></blockquote>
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
              <li><strong className="text-white">People are the trust layer.</strong> Friends/classmates lead discovery (66%); seniors and residents are used as human verification.</li>
              <li><strong className="text-white">Reliability and transparency matter.</strong> Trustworthy options and photo/reality mismatch were tied as the most-cited survey difficulties (5 responses each).</li>
              <li><strong className="text-white">The visit still matters.</strong> Room condition, dampness, cleanliness, and the street are difficult to assess from listing photos.</li>
            </ul>
          </article>
          <article className="rounded-2xl border border-amber-300/15 bg-amber-300/5 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">What comes next</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              This is a research-led design direction, not a validated housing marketplace. Next: test the total-cost, vacancy-freshness, resident-evidence, comparison, and payment-safety tasks with students, then check feasibility with accommodation providers.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-zinc-500">Study limitations: small, single-college sample; some probe kits were partial; money values were self-reported. Findings guide further testing and should not be read as population-wide rates.</p>
          </article>
        </section>

        <section className="space-y-6 rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-6 sm:p-8">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">Group submission · UI UX ISE 2</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">RoomProof, from research to prototype</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">This live case study brings together the research journey, personas, journey map, flow, epics, design direction, UI kit, prototype, and source documents. Use the linked Figma file for the team’s final screens and design prototype.</p>
            <p className="mt-3 text-xs leading-relaxed text-zinc-500">Team: Chiranjan Sahu, Aanish Bangre, Archit Utsahi, Krish Agrawal, Vir Bhalani, Nishant Panjabi, and Het Shah.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <a href="/roomproof/prototype" className="rounded-xl bg-cyan-500 p-4 text-sm font-bold text-slate-950 transition-colors hover:bg-cyan-300">Front-end prototype <ArrowUpRight className="ml-1 inline h-4 w-4" /></a>
            <a href="/roomproof/ui-kit" className="rounded-xl border border-white/15 bg-black/20 p-4 text-sm font-bold text-white transition-colors hover:border-cyan-300/50">UI kit & token exports <ArrowUpRight className="ml-1 inline h-4 w-4" /></a>
            <a href={figmaUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/15 bg-black/20 p-4 text-sm font-bold text-white transition-colors hover:border-cyan-300/50">Final screens & Figma prototype <ArrowUpRight className="ml-1 inline h-4 w-4" /></a>
            <a href="/roomproof/research-repository.pdf" download className="rounded-xl border border-white/15 bg-black/20 p-4 text-sm font-bold text-white transition-colors hover:border-cyan-300/50">Download research repository PDF <ArrowUpRight className="ml-1 inline h-4 w-4" /></a>
            <a href="/roomproof/room-hunt-probe-report.pdf" download className="rounded-xl border border-amber-300/20 bg-amber-300/5 p-4 text-sm font-bold text-amber-100 transition-colors hover:border-amber-200/50">Download probe report PDF · reconcile counts <ArrowUpRight className="ml-1 inline h-4 w-4" /></a>
            <a href="/roomproof/design-tokens.json" download className="rounded-xl border border-white/15 bg-black/20 p-4 text-sm font-bold text-white transition-colors hover:border-cyan-300/50">Export design tokens · JSON <ArrowUpRight className="ml-1 inline h-4 w-4" /></a>
            <a href="/roomproof/design-tokens.css" download className="rounded-xl border border-white/15 bg-black/20 p-4 text-sm font-bold text-white transition-colors hover:border-cyan-300/50">Export CSS variables <ArrowUpRight className="ml-1 inline h-4 w-4" /></a>
          </div>
          <div className="border-t border-white/10 pt-5">
            <h3 className="text-sm font-semibold text-white">Prototype usability tasks</h3>
            <ol className="mt-3 grid gap-2 text-sm leading-relaxed text-zinc-300 sm:grid-cols-2">
              <li>1. Find the full upfront and monthly cost of a listing.</li>
              <li>2. Tell how recently availability was confirmed.</li>
              <li>3. Find evidence from a current resident or senior.</li>
              <li>4. Compare three options and explain the choice.</li>
              <li>5. Identify a risky payment request and what to do next.</li>
            </ol>
          </div>
          <p className="text-xs leading-relaxed text-zinc-500">Prototype listings are fictional demonstration content. The interactive front-end is not a live accommodation marketplace. Design token exports are the coded companion kit and should be checked against the Figma variables before final handoff.</p>
        </section>
      </main>
    </div>
  );
}
