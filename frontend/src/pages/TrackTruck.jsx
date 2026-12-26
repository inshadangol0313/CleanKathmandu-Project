import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";
import { WARDS } from "../data/scheduleData";

const WARD_DISPATCH_DATA = {
  1: {
    routeCode: "Route #KW-01-A",
    sector: "Jamal → Durbar Marg",
    advisory:
      "Durbar Marg morning lane clear. Driver Hari Krishna approaching Naxal Chowk on schedule.",
    driver: "Hari Krishna Maharjan",
    truckLabel: "KMC Compactor Truck #01",
    wasteCategory: "Organic Waste • Green Bin",
    wasteRule: "Kitchen scraps, vegetable peels, and garden leaves only. No plastic wrappers.",
    congestionRoad: "Kantipath",
    nextTurn: "Right onto Durbar Marg in 280m",
    stops: [
      { id: 1, name: "Jamal Gate", x: 58, y: 84 },
      { id: 2, name: "Kantipath Chowk", x: 168, y: 84 },
      { id: 3, name: "Narayanhiti", x: 218, y: 158 },
      { id: 4, name: "Your Home (Stop 4)", x: 335, y: 196, isHome: true },
      { id: 5, name: "Naxal Turn", x: 432, y: 248 },
      { id: 6, name: "Ward 1 Depot", x: 528, y: 274 },
    ],
  },
  2: {
    routeCode: "Route #KW-02-A",
    sector: "Lainchaur → Lazimpat",
    advisory:
      "Embassy road traffic light (+2m delay). Narrow Galli section active near Lazimpat.",
    driver: "Bikash Tamang",
    truckLabel: "KMC Compactor Truck #02",
    wasteCategory: "Organic Waste • Green Bin",
    wasteRule: "Kitchen scraps, vegetable peels, and garden leaves only. No plastic wrappers.",
    congestionRoad: "Lazimpat Road",
    nextTurn: "Left onto Lazimpat Galli in 240m",
    stops: [
      { id: 1, name: "Lainchaur Gate", x: 58, y: 84 },
      { id: 2, name: "Uttardhoka", x: 168, y: 84 },
      { id: 3, name: "Lazimpat Chowk", x: 218, y: 158 },
      { id: 4, name: "Your Home (Stop 4)", x: 335, y: 196, isHome: true },
      { id: 5, name: "Gairidhara", x: 432, y: 248 },
      { id: 6, name: "Ward 2 Depot", x: 528, y: 274 },
    ],
  },
  3: {
    routeCode: "Route #KW-03-A",
    sector: "Panipokhari → Baluwatar",
    advisory:
      "Lazimpat Marg traffic moderate (+3m delay). Driver Ram Bahadur navigating Narrow Galli sector with extra caution.",
    driver: "Ram Bahadur Shrestha",
    truckLabel: "KMC Compactor Truck #03",
    wasteCategory: "Organic Waste • Green Bin",
    wasteRule: "Kitchen scraps, vegetable peels, and garden leaves only. No plastic wrappers.",
    congestionRoad: "Lazimpat Marg",
    nextTurn: "Right onto Panipokhari Marg in 320m",
    stops: [
      { id: 1, name: "Teaching Hosp. Gate", x: 58, y: 84 },
      { id: 2, name: "Chakrapath Chowk", x: 168, y: 84 },
      { id: 3, name: "Panipokhari Chowk", x: 218, y: 158 },
      { id: 4, name: "Your Home (Stop 4)", x: 335, y: 196, isHome: true },
      { id: 5, name: "Baluwatar Turn", x: 432, y: 248 },
      { id: 6, name: "Ward 3 Depot Terminal", x: 528, y: 274 },
    ],
  },
  4: {
    routeCode: "Route #KW-04-A",
    sector: "Baluwatar → Tangal",
    advisory:
      "Nepal Rastra Bank stretch flowing smoothly. Sub-compact tipper entering Ward 4 inner lane.",
    driver: "Suresh Lama",
    truckLabel: "KMC Compactor Truck #04",
    wasteCategory: "Organic Waste • Green Bin",
    wasteRule: "Kitchen scraps, vegetable peels, and garden leaves only. No plastic wrappers.",
    congestionRoad: "Baluwatar Marg",
    nextTurn: "Right onto Rastra Bank Lane in 190m",
    stops: [
      { id: 1, name: "Bhatbhateni", x: 58, y: 84 },
      { id: 2, name: "Rastra Bank Gate", x: 168, y: 84 },
      { id: 3, name: "Baluwatar Chowk", x: 218, y: 158 },
      { id: 4, name: "Your Home (Stop 4)", x: 335, y: 196, isHome: true },
      { id: 5, name: "Tangal Marg", x: 432, y: 248 },
      { id: 6, name: "Ward 4 Depot", x: 528, y: 274 },
    ],
  },
  5: {
    routeCode: "Route #KW-05-A",
    sector: "Hadigaun → Bishalnagar",
    advisory:
      "Narrow heritage alleyways ahead. Crew collecting household bins on foot near Hadigaun.",
    driver: "Dipesh Karki",
    truckLabel: "KMC Compactor Truck #05",
    wasteCategory: "Organic Waste • Green Bin",
    wasteRule: "Kitchen scraps, vegetable peels, and garden leaves only. No plastic wrappers.",
    congestionRoad: "Hadigaun Road",
    nextTurn: "Left onto Bishalnagar Lane in 210m",
    stops: [
      { id: 1, name: "Maligaun", x: 58, y: 84 },
      { id: 2, name: "Hadigaun Chowk", x: 168, y: 84 },
      { id: 3, name: "Satya Narayan", x: 218, y: 158 },
      { id: 4, name: "Your Home (Stop 4)", x: 335, y: 196, isHome: true },
      { id: 5, name: "Bishalnagar", x: 432, y: 248 },
      { id: 6, name: "Ward 5 Depot", x: 528, y: 274 },
    ],
  },
  6: {
    routeCode: "Route #KW-06-A",
    sector: "Chabahil → Boudha",
    advisory:
      "Ring Road junction moderate (+3m delay). Stupa perimeter collection proceeding steadily.",
    driver: "Nabin Sherpa",
    truckLabel: "KMC Compactor Truck #06",
    wasteCategory: "Organic Waste • Green Bin",
    wasteRule: "Kitchen scraps, vegetable peels, and garden leaves only. No plastic wrappers.",
    congestionRoad: "Boudha Road",
    nextTurn: "Right onto Stupa Perimeter in 350m",
    stops: [
      { id: 1, name: "Chabahil Chowk", x: 58, y: 84 },
      { id: 2, name: "Chuchepati", x: 168, y: 84 },
      { id: 3, name: "Boudha Gate", x: 218, y: 158 },
      { id: 4, name: "Your Home (Stop 4)", x: 335, y: 196, isHome: true },
      { id: 5, name: "Tinchuli", x: 432, y: 248 },
      { id: 6, name: "Ward 6 Depot", x: 528, y: 274 },
    ],
  },
};

function playChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch {
    // Ignore audio context errors
  }
}

export default function TrackTruck() {
  const { user } = useAuth();
  const [wardId, setWardId] = useState(user?.ward ?? 3);
  const [minutesLeft, setMinutesLeft] = useState(16);
  const [alertBefore, setAlertBefore] = useState(20);
  const [running, setRunning] = useState(false);
  const [chimeOn, setChimeOn] = useState(true);
  const [showTraffic, setShowTraffic] = useState(true);
  const [showGalli, setShowGalli] = useState(true);
  const [showWaterlogging, setShowWaterlogging] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [notifPermission, setNotifPermission] = useState(
    typeof Notification !== "undefined" ? Notification.permission : "unsupported",
  );

  const ward = WARDS.find((w) => w.id === wardId) ?? WARDS[2];
  const dispatch = WARD_DISPATCH_DATA[ward.id] ?? WARD_DISPATCH_DATA[3];

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => {
      setMinutesLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (running && minutesLeft === alertBefore) {
      if (chimeOn) playChime();
      if (
        typeof Notification !== "undefined" &&
        Notification.permission === "granted"
      ) {
        new Notification(`CleanKathmandu · ${ward.name}`, {
          body: `Truck arrives in ${minutesLeft} min. Put out today's Organic waste.`,
        });
      }
    }
  }, [running, minutesLeft, alertBefore, chimeOn, ward.name]);

  async function requestNotifications() {
    if (typeof Notification === "undefined") return;
    const perm = await Notification.requestPermission();
    setNotifPermission(perm);
  }

  // Compute truck position along stops 1 -> 4 as minutesLeft drops from 24 -> 0
  const progress = Math.max(0, Math.min(1, (24 - minutesLeft) / 24));
  const pts = dispatch.stops.slice(0, 4);
  const scaled = progress * (pts.length - 1);
  const segIndex = Math.min(pts.length - 2, Math.floor(scaled));
  const segT = scaled - segIndex;
  const pA = pts[segIndex];
  const pB = pts[segIndex + 1];
  const truckX = pA.x + (pB.x - pA.x) * segT;
  const truckY = pA.y + (pB.y - pA.y) * segT;

  const distanceKm = (minutesLeft * 0.0875).toFixed(1);
  const liveSpeed = segIndex >= 2 ? 8 : 18;
  const stopsServiced = segIndex >= 2 ? "Stops 1 & 2 serviced without incident. 48 household bins collected." : "Stop 1 serviced without incident. 22 household bins collected.";

  const simBaseMin = 11 * 60 + 35 + (16 - minutesLeft);
  const simH = Math.floor(simBaseMin / 60);
  const simM = simBaseMin % 60;
  const currentTimeStr = `${simH}:${String(simM).padStart(2, "0")} AM`;
  const etaTotalMin = simBaseMin + minutesLeft;
  const etaStr = `${Math.floor(etaTotalMin / 60)}:${String(etaTotalMin % 60).padStart(2, "0")} AM`;

  const statusBadgeText =
    minutesLeft === 0
      ? `Arrived at Stop 4`
      : `En Route to ${dispatch.stops[2].name.split(" ")[0]}`;

  return (
    <section className="bg-[#F4F6F9] py-6 sm:py-8">
      <Container className="space-y-5">
        {/* Top Row: Ward Selector & Live Title */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Live truck tracking
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              {ward.name} &middot; {ward.area} &middot; {dispatch.routeCode} ({ward.truckCode})
            </p>
          </div>

          <select
            aria-label="Select ward"
            value={wardId}
            onChange={(e) => setWardId(Number(e.target.value))}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 focus:border-brand-600 focus:outline-none"
          >
            {WARDS.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} &middot; {w.area}
              </option>
            ))}
          </select>
        </div>

        {/* Stitch Amber Dispatch Banner */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-amber-500 bg-white text-xs font-extrabold text-amber-800">
              {minutesLeft}m
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                  WARD {ward.id} DISPATCH
                </span>
                <p className="text-sm font-bold text-slate-900">
                  {minutesLeft === 0
                    ? "Truck has arrived at your home stop!"
                    : `Truck arrives in ${minutesLeft} min`}
                </p>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-amber-900">
                <svg className="h-3.5 w-3.5 text-brand-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                </svg>
                <span>
                  Put out today:{" "}
                  <span className="font-semibold underline decoration-amber-400 underline-offset-2">
                    Organic Waste (Wet Waste)
                  </span>
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <div className="text-left sm:text-right">
              <p className="text-[10px] font-medium text-slate-500">
                Next Route Sector
              </p>
              <p className="text-xs font-bold text-slate-900">
                {dispatch.sector}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setChimeOn((c) => !c)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                chimeOn
                  ? "border-slate-200 bg-white text-slate-800 shadow-2xs"
                  : "border-amber-300 bg-amber-100/60 text-amber-800"
              }`}
            >
              <svg className="h-3.5 w-3.5 text-brand-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
              <span>{chimeOn ? "Chime Alert On" : "Chime Alert Off"}</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Sector Grid + Dispatch Sidebar */}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          {/* Left Map Sector Card */}
          <Card className="p-4 sm:p-5 lg:col-span-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />
                <h2 className="text-sm font-bold text-slate-900 sm:text-base">
                  Kathmandu {ward.name} Live Sector Grid
                </h2>
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                  {dispatch.routeCode}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowTraffic((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    showTraffic
                      ? "border-amber-200 bg-amber-50 text-amber-800"
                      : "border-slate-200 bg-white text-slate-500"
                  }`}
                >
                  Traffic Overlays
                </button>
                <button
                  type="button"
                  onClick={() => setShowGalli((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    showGalli
                      ? "border-purple-200 bg-purple-50 text-purple-800"
                      : "border-slate-200 bg-white text-slate-500"
                  }`}
                >
                  Narrow Galli (&lt;3m)
                </button>
                <button
                  type="button"
                  onClick={() => setShowWaterlogging((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    showWaterlogging
                      ? "border-sky-200 bg-sky-50 text-sky-800"
                      : "border-slate-200 bg-white text-slate-500"
                  }`}
                >
                  Monsoon Waterlogging
                </button>

                <div className="ml-1 inline-flex items-center rounded-lg border border-slate-200 bg-white text-xs text-slate-600">
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() => setZoom((z) => Math.min(1.25, +(z + 0.1).toFixed(2)))}
                    className="px-2 py-1 hover:bg-slate-50 cursor-pointer"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() => setZoom((z) => Math.max(0.9, +(z - 0.1).toFixed(2)))}
                    className="border-x border-slate-200 px-2 py-1 hover:bg-slate-50 cursor-pointer"
                  >
                    &minus;
                  </button>
                  <button
                    type="button"
                    aria-label="Reset zoom"
                    onClick={() => setZoom(1)}
                    className="px-2 py-1 hover:bg-slate-50 cursor-pointer"
                  >
                    &#8982;
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Map Viewport */}
            <div className="relative mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F3F7F4]">
              {/* Top-left Congestion Callout */}
              {showTraffic && (
                <div className="pointer-events-none absolute left-3 top-3 z-10 max-w-[230px] rounded-xl border border-amber-200 bg-white/95 px-3 py-2 shadow-xs">
                  <div className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                    <p className="text-[11px] font-semibold leading-snug text-slate-800">
                      Live Congestion: Moderate on {dispatch.congestionRoad} (+4 min delay factored)
                    </p>
                  </div>
                </div>
              )}

              {/* Top-right Distance Pill */}
              <div className="pointer-events-none absolute right-3 top-3 z-10 rounded-xl bg-slate-900 px-3 py-1.5 text-[11px] font-bold text-white shadow-xs">
                Distance to stop: {distanceKm} km
              </div>

              <div
                style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
                className="transition-transform duration-200"
              >
                <svg viewBox="0 0 600 320" className="h-auto w-full">
                  {/* Kathmandu Neighborhood Blocks */}
                  <rect x="0" y="0" width="600" height="320" fill="#F5F8F6" />
                  <rect x="28" y="48" width="145" height="90" rx="8" fill="#E3EFE8" />
                  <rect x="330" y="55" width="150" height="95" rx="8" fill="#E3EFE8" />
                  <rect x="30" y="190" width="135" height="92" rx="8" fill="#EBF2EE" />
                  <rect x="315" y="218" width="145" height="75" rx="8" fill="#E3EFE8" />

                  {/* Zone labels */}
                  <text x="36" y="64" fontSize="8" fontWeight="700" fill="#64748B">
                    MEDICAL ENCLAVE
                  </text>
                  <text x="345" y="74" fontSize="8" fontWeight="700" fill="#64748B">
                    EMBASSY PARK ZONE
                  </text>
                  <text x="322" y="276" fontSize="8" fontWeight="700" fill="#64748B">
                    HERITAGE &amp; RESIDENTIAL BELT
                  </text>

                  {/* Street Grid */}
                  <path d="M0 84 L600 72" stroke="#FFFFFF" strokeWidth="10" />
                  <path d="M218 0 L218 320" stroke="#FFFFFF" strokeWidth="12" />
                  <path d="M180 140 L565 295" stroke="#FFFFFF" strokeWidth="9" />

                  {/* Monsoon Waterlogging Overlay */}
                  {showWaterlogging && (
                    <ellipse cx="268" cy="212" rx="44" ry="18" fill="#BAE6FD" opacity="0.65" />
                  )}

                  {/* Traffic Congestion Overlay on arterial road */}
                  {showTraffic && (
                    <>
                      <line x1="168" y1="84" x2="218" y2="158" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
                      <line x1="218" y1="78" x2="405" y2="74" stroke="#F59E0B" strokeWidth="4" strokeDasharray="8 4" />
                      <rect x="174" y="108" width="110" height="16" rx="8" fill="#991B1B" />
                      <text x="229" y="119" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FFFFFF">
                        Bottleneck Jam (+4 min)
                      </text>
                    </>
                  )}

                  {/* Narrow Galli Overlay */}
                  {showGalli && (
                    <>
                      <line
                        x1="218"
                        y1="158"
                        x2="335"
                        y2="196"
                        stroke="#9333EA"
                        strokeWidth="4"
                        strokeDasharray="6 5"
                      />
                      <rect x="92" y="176" width="142" height="17" rx="5" fill="#6B21A8" />
                      <text x="163" y="187" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FFFFFF">
                        साँघुरो गल्ली · Sub-compact Tipper (2.1m)
                      </text>
                      <rect x="234" y="150" width="152" height="17" rx="5" fill="#1E293B" />
                      <text x="310" y="161" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FFFFFF">
                        NARROW GALLI: SPEED 8 KM/H
                      </text>
                    </>
                  )}

                  {/* Free-Flow Route Segments */}
                  <polyline
                    points={`${dispatch.stops[0].x},${dispatch.stops[0].y} ${dispatch.stops[1].x},${dispatch.stops[1].y} ${dispatch.stops[2].x},${dispatch.stops[2].y}`}
                    fill="none"
                    stroke="#156153"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Remaining Route Dashed Line */}
                  <polyline
                    points={`${dispatch.stops[3].x},${dispatch.stops[3].y} ${dispatch.stops[4].x},${dispatch.stops[4].y} ${dispatch.stops[5].x},${dispatch.stops[5].y}`}
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="3"
                    strokeDasharray="5 5"
                  />

                  {/* Stops 1–6 */}
                  {dispatch.stops.map((stop) => (
                    <g key={stop.id}>
                      {stop.isHome ? (
                        <>
                          <circle cx={stop.x} cy={stop.y} r="14" fill="#FEE2E2" />
                          <circle cx={stop.x} cy={stop.y} r="8" fill="#DC2626" />
                          <rect x={stop.x - 56} y={stop.y + 14} width="112" height="18" rx="6" fill="#DC2626" />
                          <text
                            x={stop.x}
                            y={stop.y + 26}
                            textAnchor="middle"
                            fontSize="8.5"
                            fontWeight="700"
                            fill="#FFFFFF"
                          >
                            ★ {stop.name}
                          </text>
                        </>
                      ) : (
                        <>
                          <circle cx={stop.x} cy={stop.y} r="7" fill="#FFFFFF" stroke="#156153" strokeWidth="2.5" />
                          <text
                            x={stop.x}
                            y={stop.y + 2.5}
                            textAnchor="middle"
                            fontSize="7.5"
                            fontWeight="800"
                            fill="#0F172A"
                          >
                            {stop.id}
                          </text>
                          <rect
                            x={stop.x - 44}
                            y={stop.id === 3 ? stop.y - 25 : stop.y + 11}
                            width="88"
                            height="15"
                            rx="4"
                            fill="#FFFFFF"
                            stroke="#CBD5E1"
                            strokeWidth="0.8"
                          />
                          <text
                            x={stop.x}
                            y={stop.id === 3 ? stop.y - 15 : stop.y + 21}
                            textAnchor="middle"
                            fontSize="7.5"
                            fontWeight="700"
                            fill="#334155"
                          >
                            {stop.name}
                          </text>
                        </>
                      )}
                    </g>
                  ))}

                  {/* Moving Active Compactor Truck */}
                  <g transform={`translate(${truckX}, ${truckY})`}>
                    <rect x="-12" y="-26" width="44" height="14" rx="7" fill="#FFFFFF" stroke="#CBD5E1" />
                    <text x="10" y="-16" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#156153">
                      {liveSpeed} km/h
                    </text>
                    <circle cx="0" cy="0" r="12" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
                    <rect x="-6" y="-4" width="12" height="8" rx="2" fill="#FFA000" />
                  </g>
                </svg>
              </div>

              {/* Bottom Inside-Map Legend Bar */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-200/80 bg-white/95 px-4 py-2.5 text-[11px] text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-brand-700" /> Green: Free Flow
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber-500" /> Amber: Heavy Traffic (+3–5 min)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-3 border-t-2 border-dashed border-purple-700" /> Dotted Purple: Narrow Galli (&lt;2.5m)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-slate-900" /> Active Compactor Truck
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-brand-700">
                  Live: {liveSpeed} km/h
                </span>
              </div>
            </div>

            {/* Bottom Map Card Status Strip */}
            <div className="mt-3 flex flex-col justify-between gap-2 text-[11px] text-slate-500 sm:flex-row sm:items-center">
              <span className="inline-flex items-center gap-1.5">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  ✓
                </span>
                {stopsServiced}
              </span>
              <span>
                Next turn: <strong className="text-slate-800">{dispatch.nextTurn}</strong>
              </span>
            </div>
          </Card>

          {/* Right Dispatch Control Column */}
          <div className="space-y-4 lg:col-span-4">
            <Card className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-700">
                  <span className="h-2 w-2 rounded-full bg-brand-600" />
                  {statusBadgeText}
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  Current Time: {currentTimeStr}
                </span>
              </div>

              {/* Route Advisory Box */}
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
                <p className="text-[10px] font-extrabold tracking-wider text-amber-800 uppercase">
                  Route Advisory
                </p>
                <p className="mt-1 text-xs leading-relaxed text-amber-950">
                  {dispatch.advisory}
                </p>
              </div>

              {/* Estimated Arrival Box */}
              <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                    Estimated Arrival
                  </p>
                  <p className="mt-0.5 text-2xl font-extrabold text-slate-900">
                    {minutesLeft} min{" "}
                    <span className="text-xs font-medium text-slate-500">
                      (Est. {etaStr})
                    </span>
                  </p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-100 bg-white text-brand-700">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
              </div>

              {/* Today's Pickup Category Box */}
              <div className="rounded-xl border border-brand-100 bg-brand-50/70 p-3.5">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase">
                  <span className="text-brand-700">Today&apos;s Pickup Category</span>
                  <span className="text-slate-500">{ward.name} Rule</span>
                </div>
                <p className="mt-1.5 text-sm font-extrabold text-slate-900">
                  {dispatch.wasteCategory}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                  {dispatch.wasteRule}
                </p>
              </div>

              {/* Alert Selector */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <label htmlFor="alert-before" className="font-semibold text-slate-700">
                    Notify me before truck arrival
                  </label>
                  <span className="text-slate-400">Push &amp; Browser alert</span>
                </div>
                <select
                  id="alert-before"
                  value={alertBefore}
                  onChange={(e) => setAlertBefore(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-brand-600 focus:outline-none"
                >
                  <option value={10}>10 min before arrival</option>
                  <option value={20}>20 min before arrival</option>
                  <option value={30}>30 min before arrival</option>
                </select>
              </div>

              {/* Assigned Collection Crew */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase">
                  <span className="text-slate-400">Assigned Collection Crew</span>
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-brand-700">
                    Verified Crew
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white p-3">
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      {dispatch.driver}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {dispatch.truckLabel}
                    </p>
                  </div>
                  <a
                    href="tel:16600100003"
                    title="Call Ward Dispatch Helpline"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-700 hover:bg-brand-100"
                  >
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Start Demo / Reset & Browser Notifications */}
              <div className="space-y-2 pt-1">
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    className="col-span-2"
                    onClick={() => setRunning((r) => !r)}
                  >
                    {running ? "Pause" : "▶ Start demo"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setRunning(false);
                      setMinutesLeft(16);
                    }}
                  >
                    Reset
                  </Button>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  className="w-full"
                  onClick={requestNotifications}
                >
                  {notifPermission === "granted"
                    ? "Browser notifications enabled ✓"
                    : "Enable browser notifications"}
                </Button>
                <p className="text-center text-[10px] text-slate-400">
                  Demo mode: 1 real second = 1 simulated minute.
                </p>
              </div>
            </Card>

            {/* Bottom Callout Strip */}
            <Link
              to="/schedule"
              className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-xs transition-colors hover:border-brand-500"
            >
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Need segregation bags?
                </p>
                <p className="text-[11px] text-slate-500">
                  Collect biodegradable bins at {ward.name} Office
                </p>
              </div>
              <span className="text-sm font-bold text-slate-400">&rsaquo;</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
