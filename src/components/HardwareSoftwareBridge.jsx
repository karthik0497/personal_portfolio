/**
 * Clean, bright SVG-illustrated Hardware -> Wires -> PLC -> Linux PC -> Software schematic.
 * Matches Concept 2 palette (pearl white, slate-900, teal-600, cobalt-600, amber-500).
 */
export default function HardwareSoftwareBridge() {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-rose-50 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-700 ring-1 ring-rose-200">
            Hardware ↔ Software Bridge
          </span>
          <h2 className="mt-2.5 text-xl font-bold tracking-tight text-stone-950 sm:text-2xl">
            From Microcontrollers &amp; Controllers to Linux Servers &amp; Software
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-stone-700 sm:text-sm">
          Focused on software, communication protocols, testing &amp; Linux systems — while actively learning hands-on hardware wiring.
        </p>
      </div>

      {/* Responsive Schematic Flow */}
      <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
        {/* 1. Microcontroller (ESP32 / Arduino) */}
        <div className="rounded-2xl border border-slate-200 bg-[#f8fbfb] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-700">
              01 · Embedded
            </span>
            <span className="rounded bg-teal-100 px-1.5 py-0.5 font-mono text-[10px] text-teal-800">
              UART / Wi-Fi
            </span>
          </div>
          <svg viewBox="0 0 180 96" className="mx-auto h-24 w-full" aria-hidden="true">
            {/* PCB Board */}
            <rect x="28" y="14" width="124" height="68" rx="8" fill="#0f766e" />
            <rect x="34" y="20" width="112" height="56" rx="5" fill="#115e59" />
            {/* Gold pins top & bottom */}
            {Array.from({ length: 8 }).map((_, i) => (
              <g key={i}>
                <circle cx={46 + i * 12.5} cy="21" r="2.6" fill="#fbbf24" />
                <circle cx={46 + i * 12.5} cy="75" r="2.6" fill="#fbbf24" />
              </g>
            ))}
            {/* Metal RF Shield / MCU */}
            <rect x="64" y="31" width="52" height="34" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
            <text x="90" y="51" textAnchor="middle" fill="#0f172a" fontSize="9" fontFamily="monospace" fontWeight="700">
              ESP32
            </text>
            {/* USB-C Port */}
            <rect x="22" y="39" width="14" height="18" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.2" />
            {/* Wi-Fi Antenna trace */}
            <path d="M126 36 h10 v6 h-8 v6 h8 v6 h-10" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
          </svg>
          <h3 className="mt-2 text-sm font-semibold text-slate-900">ESP32 &amp; Arduino</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            MicroPython v1.24, USB &amp; WebREPL flashing, native Serial/JTAG, sensor calibration.
          </p>
        </div>

        {/* Wire Connector 1 */}
        <WireConnector label="TX / RX" color="teal" />

        {/* 2. PLC & Industrial Wiring */}
        <div className="rounded-2xl border border-slate-200 bg-[#f8fbfb] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-700">
              02 · Control
            </span>
            <span className="rounded bg-blue-100 px-1.5 py-0.5 font-mono text-[10px] text-blue-800">
              RS485 / Modbus
            </span>
          </div>
          <svg viewBox="0 0 180 96" className="mx-auto h-24 w-full" aria-hidden="true">
            {/* DIN Rail PLC body */}
            <rect x="24" y="16" width="132" height="64" rx="6" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
            <rect x="34" y="24" width="112" height="24" rx="3" fill="#ffffff" stroke="#cbd5e1" />
            {/* Status LEDs */}
            <circle cx="48" cy="36" r="3.5" fill="#10b981" />
            <circle cx="60" cy="36" r="3.5" fill="#10b981" />
            <circle cx="72" cy="36" r="3.5" fill="#f59e0b" />
            <circle cx="84" cy="36" r="3.5" fill="#2563eb" />
            <text x="118" y="39" textAnchor="middle" fill="#0f172a" fontSize="9" fontFamily="monospace" fontWeight="700">
              PyPLC
            </text>
            {/* Screw Terminals & colored jumper wires */}
            <path d="M46 72 C46 88, 70 88, 70 72" fill="none" stroke="#0d9488" strokeWidth="2.5" />
            <path d="M78 72 C78 90, 108 90, 108 72" fill="none" stroke="#2563eb" strokeWidth="2.5" />
            <path d="M116 72 C116 86, 138 86, 138 72" fill="none" stroke="#d97706" strokeWidth="2.5" />
            {Array.from({ length: 7 }).map((_, i) => (
              <rect key={i} x={41 + i * 16} y="58" width="10" height="12" rx="2" fill="#475569" />
            ))}
          </svg>
          <div className="flex items-center justify-between gap-2">
            <h3 className="mt-2 text-sm font-semibold text-slate-900">PLC, Motors &amp; Comms</h3>
            <span className="mt-2 rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[9px] font-semibold text-amber-800">
              Learning Wiring
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Custom PyPLC library, Modbus RS485, motor torque/stress loops, ASRS &amp; AGV actuators.
          </p>
        </div>

        {/* Wire Connector 2 */}
        <WireConnector label="MQTT / SSH" color="blue" />

        {/* 3. Linux PC & On-Premise Server */}
        <div className="rounded-2xl border border-slate-200 bg-[#f8fbfb] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-700">
              03 · Linux PC
            </span>
            <span className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-800">
              Docker / systemd
            </span>
          </div>
          <svg viewBox="0 0 180 96" className="mx-auto h-24 w-full" aria-hidden="true">
            {/* Monitor frame */}
            <rect x="24" y="12" width="132" height="62" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            <rect x="30" y="18" width="120" height="50" rx="3" fill="#0f172a" />
            {/* Crisp terminal lines */}
            <circle cx="38" cy="25" r="2.2" fill="#f87171" />
            <circle cx="46" cy="25" r="2.2" fill="#fbbf24" />
            <circle cx="54" cy="25" r="2.2" fill="#34d399" />
            <text x="36" y="40" fill="#5eead4" fontSize="7.5" fontFamily="monospace">$ docker compose up</text>
            <text x="36" y="51" fill="#93c5fd" fontSize="7.5" fontFamily="monospace">$ systemctl status bot</text>
            <text x="36" y="62" fill="#fde68a" fontSize="7.5" fontFamily="monospace">OK · systems live</text>
            {/* Stand */}
            <rect x="78" y="74" width="24" height="6" fill="#64748b" />
            <rect x="64" y="80" width="52" height="4" rx="2" fill="#475569" />
          </svg>
          <h3 className="mt-2 text-sm font-semibold text-slate-900">Linux, Docker &amp; VPN</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Ubuntu/Linux CLI, SSH, tmux, WireGuard VPN relay, NAT/UFW, industrial router setup.
          </p>
        </div>

        {/* Wire Connector 3 */}
        <WireConnector label="REST / WS" color="amber" />

        {/* 4. Python / FastAPI / AI Software */}
        <div className="rounded-2xl border border-slate-200 bg-[#f8fbfb] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700">
              04 · Software
            </span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] text-amber-800">
              FastAPI / AI
            </span>
          </div>
          <svg viewBox="0 0 180 96" className="mx-auto h-24 w-full" aria-hidden="true">
            {/* App Window */}
            <rect x="24" y="14" width="132" height="68" rx="7" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
            <rect x="24" y="14" width="132" height="14" rx="7" fill="#e2e8f0" />
            {/* Mini dashboard bars & telemetry curve */}
            <rect x="36" y="36" width="46" height="36" rx="4" fill="#f1f5f9" />
            <polyline points="42,64 52,54 62,58 76,42" fill="none" stroke="#0d9488" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="90" y="36" width="54" height="10" rx="3" fill="#dbeafe" />
            <rect x="90" y="50" width="42" height="8" rx="3" fill="#ccfbf1" />
            <rect x="90" y="62" width="54" height="10" rx="3" fill="#fef3c7" />
          </svg>
          <h3 className="mt-2 text-sm font-semibold text-slate-900">Backend, Vision &amp; UI</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Python, FastAPI, PostgreSQL, OpenCV/YOLOv8, Prometheus/Grafana, Web Serial &amp; PWAs.
          </p>
        </div>
      </div>
    </div>
  );
}

function WireConnector({ label, color }) {
  const stroke = color === 'blue' ? '#2563eb' : color === 'amber' ? '#d97706' : '#0d9488';
  const textClass =
    color === 'blue'
      ? 'text-blue-700 bg-blue-50 ring-blue-200'
      : color === 'amber'
      ? 'text-amber-700 bg-amber-50 ring-amber-200'
      : 'text-teal-700 bg-teal-50 ring-teal-200';

  return (
    <div className="flex flex-col items-center justify-center gap-1 py-1">
      <svg viewBox="0 0 64 20" className="hidden h-5 w-14 lg:block" aria-hidden="true">
        <path d="M2 10 H60" stroke={stroke} strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round" />
        <polygon points="56,5 64,10 56,15" fill={stroke} />
      </svg>
      <span className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider ring-1 ${textClass}`}>
        {label}
      </span>
    </div>
  );
}
