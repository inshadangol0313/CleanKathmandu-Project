import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";
import { WARDS } from "../data/scheduleData";

const STOPS = [
  { id: 1, x: 60, y: 185 },
  { id: 2, x: 145, y: 205 },
  { id: 3, x: 245, y: 155, label: "Your stop" },
  { id: 4, x: 350, y: 155 },
  { id: 5, x: 445, y: 95 },
  { id: 6, x: 525, y: 65 },
];

export default function TrackTruck() {
  const { user } = useAuth();
  const [wardId, setWardId] = useState(user?.ward ?? 3);
  const [minutesLeft, setMinutesLeft] = useState(16);
  const [alertBefore, setAlertBefore] = useState(20);
  const [running, setRunning] = useState(false);
  const [notifPermission, setNotifPermission] = useState(
    typeof Notification !== "undefined" ? Notification.permission : "unsupported",
  );

  const ward = WARDS.find((w) => w.id === wardId) ?? WARDS[2];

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
    if (
      running &&
      minutesLeft === alertBefore &&
      typeof Notification !== "undefined" &&
      Notification.permission === "granted"
    ) {
      new Notification(`CleanKathmandu · ${ward.name}`, {
        body: `Truck arrives in ${minutesLeft} min. Put out today's Organic waste.`,
      });
    }
  }, [running, minutesLeft, alertBefore, ward.name]);

  async function requestNotifications() {
    if (typeof Notification === "undefined") return;
    const perm = await Notification.requestPermission();
    setNotifPermission(perm);
  }

  const progress = Math.max(0, Math.min(1, (24 - minutesLeft) / 24));
  const truckX = 60 + progress * 185;
  const truckY = 195 - progress * 40;
  const statusLabel =
    minutesLeft === 0
      ? "Arrived at your stop"
      : minutesLeft <= alertBefore
        ? "Arriving soon"
        : "En route";

  const simHour = 7;
  const simMin = 35 - minutesLeft;
  const formattedTime = `0${simHour}:${String(simMin).padStart(2, "0")}`;

  return (
    <section className="bg-[#F4F6F9] py-8 sm:py-10">
      <Container className="space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Live truck tracking
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Simulated demo route &middot; {ward.routeName} ({ward.truckCode})
            </p>
          </div>

          <select
            value={wardId}
            onChange={(e) => setWardId(Number(e.target.value))}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900"
          >
            {WARDS.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} &middot; {w.area}
              </option>
            ))}
          </select>
        </div>

        {/* Alert Banner */}
        <div className="flex items-center gap-4 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
          <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full border-2 border-amber-500 bg-white text-amber-700">
            <span className="text-xs font-extrabold leading-none">{minutesLeft}</span>
            <span className="text-[9px]">min</span>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">
              {minutesLeft === 0
                ? "Truck has arrived at your stop!"
                : `Truck arrives in ${minutesLeft} min`}
            </p>
            <p className="text-xs text-amber-800">
              Put out today: Organic waste
            </p>
          </div>
        </div>

        {/* Map & Control Panel */}
        <div className="grid gap-5 lg:grid-cols-12">
          <Card className="p-4 sm:p-5 lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-slate-200/70 bg-[#EBF3EE]">
              <svg viewBox="0 0 580 260" className="h-auto w-full">
                {/* Park / Block shapes */}
                <rect x="30" y="25" width="110" height="45" rx="10" fill="#DDEBE3" />
                <rect x="200" y="20" width="210" height="55" rx="12" fill="#DDEBE3" />
                <rect x="285" y="190" width="130" height="48" rx="10" fill="#DDEBE3" />

                {/* Route dashed line */}
                <polyline
                  points={STOPS.map((s) => `${s.x},${s.y}`).join(" ")}
                  fill="none"
                  stroke="#64748B"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                />

                {/* Stops */}
                {STOPS.map((stop) => (
                  <g key={stop.id}>
                    <circle
                      cx={stop.x}
                      cy={stop.y}
                      r={stop.label ? 6 : 4}
                      fill={stop.label ? "#EF4444" : "#334155"}
                    />
                    <text
                      x={stop.x}
                      y={stop.y - 12}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill={stop.label ? "#DC2626" : "#475569"}
                    >
                      {stop.label ? stop.label : stop.id}
                    </text>
                  </g>
                ))}

                {/* Simulated Moving Truck */}
                <g transform={`translate(${truckX - 16}, ${truckY - 14})`}>
                  <rect width="32" height="22" rx="6" fill="#FFA000" stroke="#0F172A" strokeWidth="1.5" />
                  <circle cx="8" cy="22" r="4" fill="#0F172A" />
                  <circle cx="24" cy="22" r="4" fill="#0F172A" />
                </g>
              </svg>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-5 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-500" /> Your stop
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-700" /> Other stops
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-500" /> Truck
              </span>
            </div>
          </Card>

          <Card className="flex flex-col justify-between p-5 lg:col-span-4">
            <div className="space-y-4">
              <div>
                <p className="text-[11px] text-slate-400">Status</p>
                <span className="mt-1 inline-flex rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                  {statusLabel}
                </span>
              </div>

              <div>
                <p className="text-[11px] text-slate-400">Estimated arrival</p>
                <p className="text-3xl font-extrabold text-slate-900">
                  {minutesLeft} min
                </p>
              </div>

              <div>
                <p className="text-[11px] text-slate-400">Simulated time</p>
                <p className="text-lg font-bold text-slate-800">{formattedTime}</p>
              </div>

              <div>
                <label htmlFor="alert-before" className="text-[11px] font-semibold text-slate-600">
                  Alert me before
                </label>
                <select
                  id="alert-before"
                  value={alertBefore}
                  onChange={(e) => setAlertBefore(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900"
                >
                  <option value={10}>10 min</option>
                  <option value={20}>20 min</option>
                  <option value={30}>30 min</option>
                </select>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <Button onClick={() => setRunning((r) => !r)}>
                  {running ? "Pause" : "Start demo"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setRunning(false);
                    setMinutesLeft(22);
                  }}
                >
                  Reset
                </Button>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={requestNotifications}
              >
                {notifPermission === "granted"
                  ? "Notifications enabled ✓"
                  : "Enable notifications"}
              </Button>
              <p className="text-center text-[10px] text-slate-400">
                Demo mode: 1 real second = 1 simulated minute.
              </p>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
