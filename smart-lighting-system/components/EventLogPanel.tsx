"use client";

import { EventLog } from "@/lib/types";
import { Activity, AlertTriangle, CheckCircle, Wifi, WifiOff, Heart } from "lucide-react";

interface Props {
  events: EventLog[];
}

const iconMap = {
  motion: <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0" />,
  clear: <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />,
  online: <Wifi className="w-3.5 h-3.5 text-sky-400 shrink-0" />,
  offline: <WifiOff className="w-3.5 h-3.5 text-red-400 shrink-0" />,
  heartbeat: <Heart className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--text-muted)" }} />,
  server_error: <WifiOff className="w-3.5 h-3.5 text-orange-400 shrink-0" />,
};

const dotColor = {
  motion: "#ef4444",
  clear: "#10b981",
  online: "#0ea5e9",
  offline: "#ef4444",
  heartbeat: "#475569",
  server_error: "#f97316",
};

export default function EventLogPanel({ events }: Props) {
  return (
    <div className="hud-card p-5">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-4 h-4" style={{ color: "var(--accent-blue)" }} />
        <h3 className="text-sm font-bold mono uppercase tracking-widest" style={{ color: "var(--text-primary)" }}>
          Event Log
        </h3>
        <span
          className="ml-auto text-xs px-2 py-0.5 rounded mono"
          style={{ background: "rgba(14,165,233,0.1)", color: "var(--accent-blue)" }}
        >
          {events.length}
        </span>
      </div>

      {/* Log list */}
      <div className="event-log">
        {events.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 gap-2">
            <Activity className="w-8 h-8" style={{ color: "var(--text-muted)", opacity: 0.4 }} />
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              Waiting for events…
            </p>
          </div>
        ) : (
          <div className="relative">
            {/* Vertical timeline line */}
            <div
              className="absolute left-3 top-0 bottom-0 w-px"
              style={{ background: "var(--border)" }}
            />

            <div className="flex flex-col gap-0">
              {events.map((ev, i) => (
                <div
                  key={ev.id}
                  className="flex gap-3 items-start py-2.5 pl-1 pr-2"
                  style={{
                    opacity: 1 - i * 0.04,
                    transition: "opacity 0.3s",
                  }}
                >
                  {/* Dot */}
                  <div className="relative z-10 flex items-center justify-center" style={{ width: "20px", marginTop: "2px" }}>
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: dotColor[ev.type], boxShadow: `0 0 6px ${dotColor[ev.type]}` }}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs leading-snug" style={{ color: "var(--text-secondary)" }}>
                      {ev.description}
                    </p>
                    <p className="text-xs mt-0.5 mono" style={{ color: "var(--text-muted)" }}>
                      {ev.timestamp.toLocaleTimeString()}
                    </p>
                  </div>

                  {/* Icon */}
                  <div className="mt-0.5">{iconMap[ev.type]}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
