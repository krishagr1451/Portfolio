import { ArrowLeft, Download, ExternalLink } from "lucide-react";

const colorTokens = [
  ["Canvas", "--rp-canvas", "#F5F7F6"],
  ["Surface", "--rp-surface", "#FFFFFF"],
  ["Ink", "--rp-ink", "#12221F"],
  ["Muted", "--rp-muted", "#63716D"],
  ["Line", "--rp-line", "#DCE5E1"],
  ["Primary", "--rp-primary", "#087F70"],
  ["Accent", "--rp-accent", "#E86F51"],
  ["Highlight", "--rp-highlight", "#F2C66D"],
  ["Success", "--rp-success", "#2E7D5B"],
  ["Warning", "--rp-warning", "#9A6410"],
  ["Danger", "--rp-danger", "#B5473B"],
];

export default function RoomProofUIKitPage() {
  return (
    <div className="min-h-screen bg-[var(--rp-canvas)] text-[var(--rp-ink)]">
      <header className="border-b border-[var(--rp-line)] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5 sm:px-10">
          <a href="/projects/roomproof" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--rp-muted)] hover:text-[var(--rp-ink)]"><ArrowLeft className="h-4 w-4" /> RoomProof case study</a>
          <a href="/roomproof/prototype" className="text-sm font-semibold text-[var(--rp-primary)] hover:underline">Open prototype</a>
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-12 px-6 py-10 sm:px-10 sm:py-14">
        <section className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--rp-primary)]">RoomProof · UI Kit</p><h1 className="mt-3 text-4xl font-bold sm:text-5xl">A system for clear decisions.</h1><p className="mt-3 max-w-2xl leading-relaxed text-[var(--rp-muted)]">Coded companion kit for the front-end prototype. Tokens are available as JSON and CSS for reuse in design and development workflows.</p></div>
          <div className="flex flex-wrap gap-3">
            <a href="/roomproof/design-tokens.json" download className="inline-flex items-center gap-2 rounded-lg bg-[var(--rp-primary)] px-4 py-3 text-sm font-bold text-white hover:bg-[var(--rp-primary-hover)]"><Download className="h-4 w-4" /> JSON tokens</a>
            <a href="/roomproof/design-tokens.css" download className="inline-flex items-center gap-2 rounded-lg border border-[var(--rp-line)] bg-white px-4 py-3 text-sm font-bold hover:border-[var(--rp-primary)]"><Download className="h-4 w-4" /> CSS variables</a>
          </div>
        </section>

        <section className="space-y-5">
          <div><h2 className="text-2xl font-bold">Color roles</h2><p className="mt-1 text-sm text-[var(--rp-muted)]">Semantic colors communicate trust, cost, and action status.</p></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {colorTokens.map(([label, variable, hex]) => (
              <article key={variable} className="overflow-hidden rounded-[var(--rp-radius-medium)] border border-[var(--rp-line)] bg-white shadow-[var(--rp-shadow-card)]">
                <div className="h-20 border-b border-black/5" style={{ backgroundColor: `var(${variable})` }} />
                <div className="flex items-center justify-between gap-3 p-4"><div><h3 className="text-sm font-bold">{label}</h3><code className="text-xs text-[var(--rp-muted)]">{variable}</code></div><code className="text-xs text-[var(--rp-muted)]">{hex}</code></div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <article className="space-y-5 rounded-2xl border border-[var(--rp-line)] bg-white p-6 sm:p-8">
            <div><h2 className="text-2xl font-bold">Type scale</h2><p className="mt-1 text-sm text-[var(--rp-muted)]">DM Sans · compact labels, readable body, decisive headlines.</p></div>
            <div className="border-b border-[var(--rp-line)] pb-4"><p className="text-xs text-[var(--rp-muted)]">Display · 48 px / 1.05</p><div className="mt-2 text-4xl font-bold">Find a place.</div></div>
            <div className="border-b border-[var(--rp-line)] pb-4"><p className="text-xs text-[var(--rp-muted)]">Heading · 24 px / 1.25</p><div className="mt-2 text-2xl font-bold">Compare the real cost.</div></div>
            <div className="border-b border-[var(--rp-line)] pb-4"><p className="text-xs text-[var(--rp-muted)]">Body · 16 px / 1.5</p><p className="mt-2 leading-relaxed">See rent, deposit, brokerage, and monthly extras before planning a visit.</p></div>
            <div><p className="text-xs text-[var(--rp-muted)]">Caption · 13 px / 1.4</p><p className="mt-2 text-[13px] text-[var(--rp-muted)]">Last confirmed by a current resident · sample content</p></div>
          </article>
          <article className="space-y-5 rounded-2xl border border-[var(--rp-line)] bg-white p-6 sm:p-8">
            <div><h2 className="text-2xl font-bold">Interface components</h2><p className="mt-1 text-sm text-[var(--rp-muted)]">Primary actions are explicit; metadata stays scannable.</p></div>
            <div className="flex flex-wrap gap-3"><button className="rounded-lg bg-[var(--rp-primary)] px-4 py-3 text-sm font-bold text-white">Primary action</button><button className="rounded-lg border border-[var(--rp-line)] px-4 py-3 text-sm font-bold">Secondary</button><button className="rounded-lg px-4 py-3 text-sm font-bold text-[var(--rp-primary)]">Text action</button></div>
            <label className="block text-xs font-bold text-[var(--rp-muted)]">Area or listing<input className="mt-2 h-11 w-full rounded-lg border border-[var(--rp-line)] px-3 text-sm outline-none focus:border-[var(--rp-primary)]" placeholder="Try Andheri West" /></label>
            <div className="flex flex-wrap gap-2"><span className="rounded-full bg-[#e6f4f0] px-3 py-1.5 text-xs font-bold text-[var(--rp-primary)]">Near college</span><span className="rounded-full bg-[#fff4d8] px-3 py-1.5 text-xs font-bold text-[#78531a]">Illustrative data</span><span className="rounded-full bg-[#fcebe8] px-3 py-1.5 text-xs font-bold text-[var(--rp-danger)]">Verify before paying</span></div>
            <div className="rounded-xl border border-[var(--rp-line)] p-4"><div className="flex items-start justify-between gap-3"><div><div className="font-bold">Cost summary</div><div className="mt-1 text-sm text-[var(--rp-muted)]">Upfront and monthly costs separated</div></div><span className="rounded-full bg-[#e6f4f0] px-2.5 py-1 text-xs font-bold text-[var(--rp-success)]">Clear</span></div></div>
          </article>
        </section>

        <section className="rounded-2xl border border-[var(--rp-line)] bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold">Spacing, radius & elevation</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-3">
            <div><p className="text-xs font-bold uppercase tracking-wide text-[var(--rp-muted)]">Spacing</p><div className="mt-3 flex items-end gap-2">{[["4", "4 px"], ["8", "8 px"], ["12", "12 px"], ["16", "16 px"], ["24", "24 px"], ["32", "32 px"]].map(([width, label]) => <div key={label} className="flex flex-col items-center gap-2"><div className="rounded-sm bg-[var(--rp-primary)]" style={{ width: `${width}px`, height: `${width}px` }} /><span className="text-[10px] text-[var(--rp-muted)]">{label}</span></div>)}</div></div>
            <div><p className="text-xs font-bold uppercase tracking-wide text-[var(--rp-muted)]">Radius</p><div className="mt-3 flex gap-3"><div className="grid h-14 w-14 place-items-center rounded-lg border border-[var(--rp-line)] text-[10px]">8</div><div className="grid h-14 w-14 place-items-center rounded-[14px] border border-[var(--rp-line)] text-[10px]">14</div><div className="grid h-14 w-14 place-items-center rounded-[20px] border border-[var(--rp-line)] text-[10px]">20</div></div></div>
            <div><p className="text-xs font-bold uppercase tracking-wide text-[var(--rp-muted)]">Elevation</p><div className="mt-3 rounded-xl border border-[var(--rp-line)] bg-white p-4 shadow-[var(--rp-shadow-card)]"><span className="text-sm font-semibold">Listing surface</span></div></div>
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#e6f4f0] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div><h2 className="text-xl font-bold">Figma source</h2><p className="mt-1 text-sm text-[var(--rp-muted)]">Use the shared RoomProof file to review the design and prototype.</p></div>
          <a href="https://www.figma.com/design/yUZIq6DlZ9XnvJFY0hy6lQ/RoomProof?node-id=0-1&t=ykGPIIbo5EBSeXLF-0" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--rp-primary)] hover:underline">Open Figma <ExternalLink className="h-4 w-4" /></a>
        </section>
        <p className="text-xs leading-relaxed text-[var(--rp-muted)]">This coded companion makes the front-end prototype’s token values downloadable. Check parity with the source Figma variables before treating it as an official design export.</p>
      </main>
    </div>
  );
}
