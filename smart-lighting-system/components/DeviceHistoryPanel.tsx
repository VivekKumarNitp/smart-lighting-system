"use client";

import { DeviceState } from "@/lib/types";
import { Clock, TrendingUp, Wifi } from "lucide-react";

interface Props {
  history: DeviceState[];
  serverConnected: boolean;
  lastFetchTime: Date | null;
}

function formatTime(dateString: string): string {
  return new Date(dateString).toLocaleTimeString();
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
  return date.toLocaleDateString();
}

function getRSSIColor(rssi: number): string {
  if (rssi >= -60) return "var(--accent-green)";
  if (rssi >= -70) return "var(--accent-amber)";
  return "var(--motion-active)";
}

export default function DeviceHistoryPanel({ history, serverConnected, lastFetchTime }: Props) {
  const recentHistory = history.slice(0, 10); // Show last 10 entries

  return (
    <div className="hud-card p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" style={{ color: "var(--accent-blue)" }} />
          <h3 className="text-sm font-bold mono uppercase tracking-wider" style={{ color: "var(--text-primary)" }}>
            Device History
          </h3>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: serverConnected ? "var(--accent-green)" : "var(--motion-active)" }}
            />
            <span className="text-xs mono" style={{ color: serverConnected ? "var(--accent-green)" : "var(--motion-active)" }}>
              {serverConnected ? "Server Online" : "Unable to fetch data from server"}
            </span>
          </div>
          
          {lastFetchTime && (
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              Last fetch: {lastFetchTime.toLocaleTimeString()}
            </span>
          )}
        </div>
      </div>

      {!serverConnected && (
        <div 
          className="mb-4 p-3 rounded-lg border text-center"
          style={{
            background: "rgba(239,68,68,0.08)",
            borderColor: "rgba(239,68,68,0.3)",
            color: "var(--motion-active)"
          }}
        >
          <p className="text-sm font-semibold">⚠️ Server Connection Lost</p>
          <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            Unable to fetch data from SmartHub server. Showing cached history.
          </p>
        </div>
      )}

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {recentHistory.length === 0 ? (
          <div className="text-center py-8" style={{ color: "var(--text-muted)" }}>
            <TrendingUp className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No history data available</p>
          </div>
        ) : (
          recentHistory.map((entry, index) => (
            <div
              key={`${entry.last_updated}-${index}`}
              className="flex items-center justify-between p-2 rounded border"
              style={{
                background: index === 0 ? "rgba(14,165,233,0.05)" : "var(--bg-secondary)",
                borderColor: index === 0 ? "var(--border-glow)" : "var(--border)",
              }}
            >
              <div className="flex items-center gap-3">
                <span className="text-xs mono" style={{ color: "var(--text-muted)" }}>
                  {formatTime(entry.last_updated)}
                </span>
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {formatDate(entry.last_updated)}
                </span>
                
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: entry.online ? "var(--accent-green)" : "var(--motion-active)" }}
                  />
                  <span className="text-xs" style={{ color: entry.online ? "var(--accent-green)" : "var(--motion-active)" }}>
                    {entry.online ? "Online" : "Offline"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-xs">
                  <span style={{ color: "var(--text-muted)" }}>Motion: </span>
                  <span style={{ color: entry.data.motion === "DETECTED" ? "var(--motion-active)" : "var(--accent-green)" }}>
                    {entry.data.motion === "DETECTED" ? "🚨 DETECTED" : "✅ Clear"}
                  </span>
                </div>

                {entry.data.alert && (
                  <div className="text-xs">
                    <span style={{ color: "var(--motion-active)" }}>🔔 Alert</span>
                  </div>
                )}

                <div className="flex items-center gap-1">
                  <Wifi className="w-3 h-3" style={{ color: getRSSIColor(entry.data.rssi) }} />
                  <span className="text-xs mono" style={{ color: getRSSIColor(entry.data.rssi) }}>
                    {entry.data.rssi} dBm
                  </span>
                </div>

                <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {Math.floor(entry.data.uptime / 60)}m up
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {history.length > 10 && (
        <div className="mt-3 text-center">
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Showing 10 of {history.length} total entries
          </p>
        </div>
      )}
    </div>
  );
}