"use client";

import { DeviceState } from "@/lib/types";
import { RefreshCw, Cpu, Wifi } from "lucide-react";

interface Props {
  device: DeviceState;
  pollCount: number;
  isLoading: boolean;
  serverConnected: boolean;
  lastFetchTime: Date | null;
  onRefresh: () => void;
  onRestart: () => void;
}

function formatUptime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

function getRSSIBars(rssi: number): number {
  if (rssi >= -50) return 4;
  if (rssi >= -60) return 3;
  if (rssi >= -70) return 2;
  return 1;
}

function getRSSIColor(rssi: number): string {
  if (rssi >= -60) return "var(--accent-green)";
  if (rssi >= -70) return "var(--accent-amber)";
  return "var(--motion-active)";
}

export default function StatusBar({ device, pollCount, isLoading, serverConnected, lastFetchTime, onRefresh, onRestart }: Props) {
  const bars = getRSSIBars(device.data.rssi);
  const rssiColor = getRSSIColor(device.data.rssi);

  return (
    <div className="hud-card p-4">
      <div className="flex flex-wrap items-center gap-4 justify-between">
        {/* Left: Device ID & status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div
              className={`w-2.5 h-2.5 rounded-full status-online`}
              style={{ background: device.online ? "var(--accent-green)" : "var(--motion-active)" }}
            />
            <span className="font-bold mono text-sm" style={{ color: "var(--text-primary)" }}>
              {device.device_id}
            </span>
          </div>
          <span
            className="text-xs px-2 py-0.5 rounded border mono"
            style={{
              color: device.online ? "var(--accent-green)" : "var(--motion-active)",
              borderColor: device.online ? "var(--accent-green)" : "var(--motion-active)",
              background: device.online ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.08)",
            }}
          >
            {device.online ? "ONLINE" : "OFFLINE"}
          </span>
        </div>

        {/* Center: Stats */}
        <div className="flex items-center gap-6">
          {/* Server Status */}
          <div className="text-center">
            <p className="text-xs uppercase tracking-wide mb-0.5" style={{ color: "var(--text-muted)" }}>
              Server
            </p>
            <div className="flex items-center gap-1.5">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: serverConnected ? "var(--accent-green)" : "var(--motion-active)" }}
              />
              <span className="text-xs mono" style={{ color: serverConnected ? "var(--accent-green)" : "var(--motion-active)" }}>
                {serverConnected ? "CONNECTED" : "DISCONNECTED"}
              </span>
            </div>
            {lastFetchTime && (
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                Last: {lastFetchTime.toLocaleTimeString()}
              </p>
            )}
          </div>

          {/* Uptime */}
          <div className="text-center">
            <p className="text-xs uppercase tracking-wide mb-0.5" style={{ color: "var(--text-muted)" }}>
              Uptime
            </p>
            <p className="text-sm font-bold mono" style={{ color: "var(--accent-cyan)" }}>
              {formatUptime(device.data.uptime)}
            </p>
          </div>

          {/* RSSI */}
          <div className="text-center">
            <p className="text-xs uppercase tracking-wide mb-0.5" style={{ color: "var(--text-muted)" }}>
              Signal
            </p>
            <div className="flex items-end gap-0.5 justify-center">
              {[1, 2, 3, 4].map((b) => (
                <div
                  key={b}
                  className="signal-bar w-2 rounded-sm"
                  style={{
                    height: `${b * 4 + 4}px`,
                    background: b <= bars ? rssiColor : "var(--border)",
                  }}
                />
              ))}
              <span className="text-xs ml-1 mono" style={{ color: rssiColor }}>
                {device.data.rssi} dBm
              </span>
            </div>
          </div>

          {/* Poll count */}
          <div className="text-center hidden sm:block">
            <p className="text-xs uppercase tracking-wide mb-0.5" style={{ color: "var(--text-muted)" }}>
              Polls (3s)
            </p>
            <p className="text-sm font-bold mono" style={{ color: "var(--text-secondary)" }}>
              {pollCount}
            </p>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onRefresh}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all"
            style={{
              borderColor: "var(--border-glow)",
              color: "var(--accent-blue)",
              background: "rgba(14,165,233,0.08)",
            }}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </button>

          <button
            onClick={onRestart}
            disabled={!device.online}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all"
            style={{
              borderColor: device.online ? "rgba(239,68,68,0.4)" : "var(--border)",
              color: device.online ? "var(--motion-active)" : "var(--text-muted)",
              background: device.online ? "rgba(239,68,68,0.08)" : "transparent",
              cursor: device.online ? "pointer" : "not-allowed",
            }}
          >
            <Cpu className="w-3.5 h-3.5" />
            Restart
          </button>
        </div>
      </div>
    </div>
  );
}
