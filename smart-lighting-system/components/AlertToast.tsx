"use client";

import { AlertEvent } from "@/lib/types";
import { X, AlertTriangle, CheckCircle, Wifi, WifiOff, Bell } from "lucide-react";

interface Props {
  alerts: AlertEvent[];
  onDismiss: (id: string) => void;
}

const iconMap = {
  motion: <AlertTriangle className="w-5 h-5 text-red-400" />,
  clear: <CheckCircle className="w-5 h-5 text-emerald-400" />,
  online: <Wifi className="w-5 h-5 text-sky-400" />,
  offline: <WifiOff className="w-5 h-5 text-red-400" />,
  alarm_test: <Bell className="w-5 h-5 text-violet-400" />,
  server_error: <WifiOff className="w-5 h-5 text-orange-400" />,
};

const colorMap = {
  motion: "border-red-500/50 bg-red-950/60",
  clear: "border-emerald-500/50 bg-emerald-950/60",
  online: "border-sky-500/50 bg-sky-950/60",
  offline: "border-red-500/50 bg-red-950/60",
  alarm_test: "border-violet-500/50 bg-violet-950/60",
  server_error: "border-orange-500/50 bg-orange-950/60",
};

export default function AlertToast({ alerts, onDismiss }: Props) {
  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className={`alert-enter hud-card ${colorMap[alert.type]} backdrop-blur-md pointer-events-auto`}
          style={{ backdropFilter: "blur(12px)" }}
        >
          <div className="flex items-start gap-3 p-4">
            <div className="mt-0.5 shrink-0">{iconMap[alert.type]}</div>
            <div className="flex-1 min-w-0">
              <p
                className="text-sm font-medium leading-snug"
                style={{
                  color: "var(--text-primary)",
                  fontFamily: "'Exo 2', sans-serif",
                }}
              >
                {alert.message}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                {alert.timestamp.toLocaleTimeString()}
              </p>
            </div>
            <button
              onClick={() => onDismiss(alert.id)}
              className="shrink-0 p-1 rounded hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
