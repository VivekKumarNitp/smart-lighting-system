"use client";

import { DeviceState, EventLog } from "@/lib/types";
import { Zap, Clock, Radio, BarChart2 } from "lucide-react";

interface Props {
  device: DeviceState;
  events: EventLog[];
}

function formatUptime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

export default function StatsPanel({ device, events }: Props) {
  const motionCount = events.filter((e) => e.type === "motion").length;
  const lastMotion = events.find((e) => e.type === "motion");

  const stats = [
    {
      label: "Uptime",
      value: formatUptime(device.data.uptime),
      icon: <Clock className="w-4 h-4" />,
      color: "var(--accent-cyan)",
    },
    {
      label: "Motion Events",
      value: String(motionCount),
      icon: <Zap className="w-4 h-4" />,
      color: "var(--motion-active)",
    },
    {
      label: "Signal Strength",
      value: `${device.data.rssi} dBm`,
      icon: <Radio className="w-4 h-4" />,
      color: device.data.rssi >= -60 ? "var(--accent-green)" : device.data.rssi >= -70 ? "var(--accent-amber)" : "var(--motion-active)",
    },
    {
      label: "Last Trigger",
      value: lastMotion ? lastMotion.timestamp.toLocaleTimeString() : "—",
      icon: <BarChart2 className="w-4 h-4" />,
      color: "var(--accent-blue)",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((s, i) => (
        <div key={i} className={`hud-card p-4 fade-in-${i + 2}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold" style={{ color: "var(--text-muted)" }}>
              {s.label}
            </span>
            <span style={{ color: s.color }}>{s.icon}</span>
          </div>
          <p className="text-xl font-black mono" style={{ color: s.color }}>
            {s.value}
          </p>
        </div>
      ))}
    </div>
  );
}
