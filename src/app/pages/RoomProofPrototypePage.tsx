import { useState } from "react";
import { ArrowDownUp, ArrowLeft, ArrowRight, BadgeCheck, Bookmark, Check, ChevronDown, CircleHelp, MapPin, Search, ShieldAlert, SlidersHorizontal, Users, Wallet, X } from "lucide-react";

type Stay = {
  id: string;
  name: string;
  area: string;
  commute: number;
  rent: number;
  deposit: number;
  brokerage: number;
  monthlyExtras: number;
  roomType: string;
  residents: number;
  confirmed: string;
  image: string;
  verification: string;
};

const stays: Stay[] = [
  {
    id: "stay-a",
    name: "Garden Court Shared Home",
    area: "Andheri West",
    commute: 12,
    rent: 11200,
    deposit: 24000,
    brokerage: 0,
    monthlyExtras: 1400,
    roomType: "Shared room",
    residents: 2,
    confirmed: "Demo data · not a real vacancy",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
    verification: "Example resident notes and written cost breakdown",
  },
  {
    id: "stay-b",
    name: "Palm Lane Student PG",
    area: "Versova",
    commute: 18,
    rent: 9800,
    deposit: 19600,
    brokerage: 8500,
    monthlyExtras: 2100,
    roomType: "PG",
    residents: 1,
    confirmed: "Demo data · not a real vacancy",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85",
    verification: "Example rules, bills, and resident feedback",
  },
  {
    id: "stay-c",
    name: "Cedar House 2BHK Share",
    area: "Juhu",
    commute: 24,
    rent: 14500,
    deposit: 30000,
    brokerage: 0,
    monthlyExtras: 1250,
    roomType: "Private room",
    residents: 3,
    confirmed: "Demo data · not a real vacancy",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
    verification: "Example visit checklist and neighbourhood notes",
  },
];

const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export default function RoomProofPrototypePage() {
  const [query, setQuery] = useState("");
  const [maxBudget, setMaxBudget] = useState(18000);
  const [roomType, setRoomType] = useState("Any room type");
  const [sortBy, setSortBy] = useState("commute");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [activeStay, setActiveStay] = useState<Stay | null>(null);
  const [dialogMode, setDialogMode] = useState<"details" | "visit">("details");
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const filteredStays = stays.filter((stay) => {
    const matchesQuery = `${stay.name} ${stay.area}`.toLowerCase().includes(query.toLowerCase());
    const matchesBudget = stay.rent + stay.monthlyExtras <= maxBudget;
    const matchesRoomType = roomType === "Any room type" || stay.roomType === roomType;
    return matchesQuery && matchesBudget && matchesRoomType;
  });
  const orderedStays = [...filteredStays].sort((first, second) => {
    if (sortBy === "monthly") return first.rent + first.monthlyExtras - second.rent - second.monthlyExtras;
    return first.commute - second.commute;
  });

  const toggleId = (ids: string[], id: string, setIds: (value: string[]) => void, limit?: number) => {
    if (ids.includes(id)) {
      setIds(ids.filter((item) => item !== id));
    } else if (!limit || ids.length < limit) {
      setIds([...ids, id]);
    }
  };

  const checklist = ["I have seen the exact room in person", "The full cost and refund terms are written down", "I have spoken with a current resident", "I will not pay a token before verification"];

  return (
    <div className="min-h-screen bg-[#f5f7f6] text-[#12221f]">
      <header className="sticky top-0 z-30 border-b border-[#dce5e1] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 lg:px-10">
          <a href="/projects/roomproof" className="flex items-center gap-3" aria-label="Back to RoomProof case study">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#087f70] text-sm font-bold text-white">R</span>
            <span><span className="block text-base font-bold">RoomProof</span><span className="block text-xs text-[#63716d]">Student housing, with fewer unknowns</span></span>
          </a>
          <div className="hidden items-center gap-5 text-sm text-[#63716d] md:flex"><span className="font-semibold text-[#087f70]">Find a place</span><span>Saved {savedIds.length > 0 ? `(${savedIds.length})` : ""}</span><a href="/projects/roomproof" className="hover:text-[#12221f]">Case study</a></div>
          <a href="/projects/roomproof" className="inline-flex items-center gap-2 rounded-lg border border-[#dce5e1] px-3 py-2 text-sm font-semibold hover:border-[#087f70]"><ArrowLeft className="h-4 w-4" /><span className="hidden sm:inline">Portfolio</span></a>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-5 py-8 lg:px-10 lg:py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f70]">Andheri · Juhu · Versova</p><h1 className="mt-2 text-3xl font-bold sm:text-4xl">Find a place that checks out.</h1><p className="mt-2 text-sm text-[#63716d]">Compare the real cost, commute, and people behind each place.</p></div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fff4d8] px-3 py-2 text-xs font-semibold text-[#78531a]"><CircleHelp className="h-4 w-4" /> Demo prototype · sample listings only</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-[#dce5e1] bg-white p-5 shadow-[0_12px_32px_rgba(18,34,31,0.05)]">
            <div className="flex items-center justify-between"><h2 className="font-bold">Your search</h2><SlidersHorizontal className="h-4 w-4 text-[#087f70]" /></div>
            <label className="mt-5 block text-xs font-semibold text-[#63716d]" htmlFor="area-search">Area or listing</label>
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-[#dce5e1] px-3"><Search className="h-4 w-4 text-[#63716d]" /><input id="area-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Andheri West" className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#97a39f]" /></div>
            <label className="mt-5 block text-xs font-semibold text-[#63716d]" htmlFor="budget-range">Monthly budget <span className="float-right text-[#12221f]">Up to {rupees(maxBudget)}</span></label>
            <input id="budget-range" type="range" min="10000" max="25000" step="500" value={maxBudget} onChange={(event) => setMaxBudget(Number(event.target.value))} className="mt-3 w-full accent-[#087f70]" />
            <label className="mt-5 block text-xs font-semibold text-[#63716d]" htmlFor="room-type">Room type</label>
            <div className="relative mt-2"><select id="room-type" value={roomType} onChange={(event) => setRoomType(event.target.value)} className="h-11 w-full appearance-none rounded-xl border border-[#dce5e1] bg-white px-3 pr-9 text-sm outline-none focus:border-[#087f70]"><option>Any room type</option><option>Shared room</option><option>PG</option><option>Private room</option></select><ChevronDown className="pointer-events-none absolute right-3 top-3.5 h-4 w-4 text-[#63716d]" /></div>
            <div className="mt-6 border-t border-[#e8eeeb] pt-5"><p className="text-xs font-semibold uppercase tracking-wide text-[#63716d]">Prioritise</p><div className="mt-3 flex flex-wrap gap-2"><span className="rounded-full bg-[#e6f4f0] px-3 py-1.5 text-xs font-semibold text-[#087f70]">Near college</span><span className="rounded-full bg-[#e6f4f0] px-3 py-1.5 text-xs font-semibold text-[#087f70]">Verified costs</span><span className="rounded-full bg-[#e6f4f0] px-3 py-1.5 text-xs font-semibold text-[#087f70]">Resident notes</span></div></div>
            <div className="mt-6 rounded-xl bg-[#f5f7f6] p-4"><div className="flex items-center gap-2 text-sm font-bold"><ShieldAlert className="h-4 w-4 text-[#b5473b]" /> Payment safety</div><p className="mt-2 text-xs leading-relaxed text-[#63716d]">Visit first. Verify the exact room, terms, and recipient before paying anything.</p></div>
          </aside>

          <section aria-label="Accommodation listings">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-[#63716d]"><strong className="text-[#12221f]">{orderedStays.length} examples</strong> · Illustrative only</p><label className="inline-flex items-center gap-2 rounded-lg border border-[#dce5e1] bg-white px-3 py-2 text-sm font-medium"><ArrowDownUp className="h-4 w-4" /><span className="sr-only">Sort listings</span><select aria-label="Sort listings" value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="bg-transparent outline-none"><option value="commute">Closest first</option><option value="monthly">Lowest monthly total</option></select></label></div>
            {orderedStays.length === 0 ? <div className="rounded-2xl border border-dashed border-[#b8c8c1] bg-white p-12 text-center"><h2 className="font-bold">No demo listings match</h2><p className="mt-2 text-sm text-[#63716d]">Try another area, room type, or budget.</p></div> : <div className="grid gap-5 xl:grid-cols-2">{orderedStays.map((stay) => {
              const isSaved = savedIds.includes(stay.id);
              const isCompared = compareIds.includes(stay.id);
              const monthlyTotal = stay.rent + stay.monthlyExtras;
              const upfront = stay.rent + stay.deposit + stay.brokerage;
              return <article key={stay.id} className="overflow-hidden rounded-2xl border border-[#dce5e1] bg-white shadow-[0_12px_32px_rgba(18,34,31,0.06)]">
                <div className="relative aspect-[16/7] overflow-hidden bg-[#dce5e1]"><img src={stay.image} alt={`Illustrative interior for ${stay.name}`} className="h-full w-full object-cover" loading="lazy" /><span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#78531a]">Illustrative listing</span><button aria-label={isSaved ? `Remove ${stay.name} from saved` : `Save ${stay.name}`} onClick={() => toggleId(savedIds, stay.id, setSavedIds)} className={`absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full ${isSaved ? "bg-[#087f70] text-white" : "bg-white/95 text-[#12221f]"}`}><Bookmark className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} /></button></div>
                <div className="p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-bold">{stay.name}</h2><p className="mt-1 flex items-center gap-1 text-sm text-[#63716d]"><MapPin className="h-4 w-4" />{stay.area} · {stay.commute} min to college</p></div><span className="rounded-lg bg-[#e6f4f0] px-3 py-2 text-xs font-bold text-[#087f70]">{stay.roomType}</span></div>
                  <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#f5f7f6] p-4 sm:grid-cols-4"><div><div className="text-[11px] text-[#63716d]">Monthly total</div><div className="mt-1 font-bold">{rupees(monthlyTotal)}</div></div><div><div className="text-[11px] text-[#63716d]">Move-in estimate</div><div className="mt-1 font-bold">{rupees(upfront)}</div></div><div><div className="text-[11px] text-[#63716d]">Deposit</div><div className="mt-1 font-bold">{rupees(stay.deposit)}</div></div><div><div className="text-[11px] text-[#63716d]">Brokerage</div><div className="mt-1 font-bold">{stay.brokerage ? rupees(stay.brokerage) : "None"}</div></div></div>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#63716d]"><span className="inline-flex items-center gap-1 text-[#2e7d5b]"><BadgeCheck className="h-4 w-4" /> Sample cost breakdown</span><span className="inline-flex items-center gap-1"><Users className="h-4 w-4" />{stay.residents} example resident notes</span></div><p className="mt-2 text-[11px] text-[#9a6410]">{stay.confirmed}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#e8eeeb] pt-4"><label className="inline-flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={isCompared} onChange={() => toggleId(compareIds, stay.id, setCompareIds, 3)} className="h-4 w-4 accent-[#087f70]" />Compare</label><div className="flex gap-2"><button onClick={() => { setActiveStay(stay); setDialogMode("visit"); setCheckedItems([]); }} className="rounded-lg px-3 py-2 text-sm font-semibold text-[#087f70] hover:bg-[#e6f4f0]">Plan a visit</button><button onClick={() => { setActiveStay(stay); setDialogMode("details"); }} className="inline-flex items-center gap-1 rounded-lg bg-[#087f70] px-3 py-2 text-sm font-semibold text-white hover:bg-[#06685d]">View details <ArrowRight className="h-4 w-4" /></button></div></div>
                </div>
              </article>;
            })}</div>}
          </section>
        </div>
      </main>

      {compareIds.length > 0 && <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[#dce5e1] bg-white/95 p-4 shadow-[0_-8px_24px_rgba(18,34,31,0.08)] backdrop-blur"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3"><p className="text-sm font-semibold">{compareIds.length} of 3 options selected to compare</p><div className="flex gap-2"><button onClick={() => setCompareIds([])} className="rounded-lg px-3 py-2 text-sm text-[#63716d]">Clear</button><button disabled={compareIds.length < 2} onClick={() => setShowCompare(true)} className="rounded-lg bg-[#12221f] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40">Compare options</button></div></div></div>}

      {(activeStay || showCompare) && <div className="fixed inset-0 z-40 grid place-items-center bg-[#12221f]/55 p-4" role="presentation" onClick={() => { setActiveStay(null); setShowCompare(false); }}><section role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={(event) => event.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f70]">RoomProof checklist</p><h2 id="dialog-title" className="mt-2 text-2xl font-bold">{showCompare ? "Compare your shortlist" : activeStay?.name}</h2></div><button onClick={() => { setActiveStay(null); setShowCompare(false); }} aria-label="Close dialog" className="grid h-9 w-9 place-items-center rounded-full bg-[#f5f7f6]"><X className="h-4 w-4" /></button></div>
        {showCompare ? <div className="mt-6 grid gap-3 sm:grid-cols-2">{stays.filter((stay) => compareIds.includes(stay.id)).map((stay) => <div key={stay.id} className="rounded-xl border border-[#dce5e1] p-4"><h3 className="font-bold">{stay.name}</h3><p className="mt-2 text-sm text-[#63716d]">{stay.area} · {stay.commute} min commute</p><p className="mt-4 text-sm">Monthly total <strong className="float-right">{rupees(stay.rent + stay.monthlyExtras)}</strong></p><p className="mt-2 text-sm">Move-in estimate <strong className="float-right">{rupees(stay.rent + stay.deposit + stay.brokerage)}</strong></p><p className="mt-2 text-sm">Brokerage <strong className="float-right">{stay.brokerage ? rupees(stay.brokerage) : "None"}</strong></p></div>)}</div> : activeStay && <><p className="mt-3 text-sm leading-relaxed text-[#63716d]">{dialogMode === "visit" ? "Use this checklist before you visit or pay. These are prototype prompts, not legal or financial advice." : activeStay.verification}</p><div className="mt-5 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-[#f5f7f6] p-4"><div className="text-xs text-[#63716d]">Monthly total</div><strong className="mt-1 block text-lg">{rupees(activeStay.rent + activeStay.monthlyExtras)}</strong><p className="mt-1 text-xs text-[#63716d]">Rent {rupees(activeStay.rent)} + example extras {rupees(activeStay.monthlyExtras)}</p></div><div className="rounded-xl bg-[#f5f7f6] p-4"><div className="text-xs text-[#63716d]">Move-in estimate</div><strong className="mt-1 block text-lg">{rupees(activeStay.rent + activeStay.deposit + activeStay.brokerage)}</strong><p className="mt-1 text-xs text-[#63716d]">First rent + deposit + brokerage</p></div></div>{dialogMode === "visit" ? <><div className="mt-5 space-y-3">{checklist.map((item) => <label key={item} className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#dce5e1] p-3 text-sm"><input type="checkbox" checked={checkedItems.includes(item)} onChange={() => toggleId(checkedItems, item, setCheckedItems)} className="mt-0.5 h-4 w-4 accent-[#087f70]" /><span>{item}</span></label>)}</div><div className="mt-5 flex items-start gap-3 rounded-xl border border-[#f1d8a1] bg-[#fff8e7] p-4 text-sm text-[#78531a]"><ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" /><p>Do not pay before inspecting the exact room, confirming the owner/agent, and getting charges and terms in writing.</p></div></> : <><div className="mt-5 rounded-xl border border-[#dce5e1] p-4"><h3 className="text-sm font-bold">Before you decide</h3><ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[#63716d]"><li>{activeStay.confirmed}</li><li>{activeStay.residents} example resident notes available</li><li>Confirm current vacancy directly; this demo has no real listings.</li></ul></div><button onClick={() => { setDialogMode("visit"); setCheckedItems([]); }} className="mt-5 w-full rounded-lg bg-[#087f70] px-4 py-3 text-sm font-bold text-white hover:bg-[#06685d]">Plan a safe visit <ArrowRight className="ml-1 inline h-4 w-4" /></button></>}<button onClick={() => { setActiveStay(null); setCheckedItems([]); }} className="mt-3 w-full rounded-lg border border-[#dce5e1] px-4 py-3 text-sm font-bold hover:border-[#087f70]">Close</button></>}
      </section></div>}

      <footer className="border-t border-[#dce5e1] bg-white px-5 py-5 text-center text-xs text-[#63716d]">RoomProof prototype · Illustrative content only · Built from student accommodation research</footer>
    </div>
  );
}
