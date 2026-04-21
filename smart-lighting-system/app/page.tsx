"use client";

import { useDeviceData } from "@/lib/useDeviceData";
import AlertToast from "@/components/AlertToast";
import MotionCard from "@/components/MotionCard";
import LEDCard from "@/components/LEDCard";
import BuzzerCard from "@/components/BuzzerCard";
import StatusBar from "@/components/StatusBar";
import EventLogPanel from "@/components/EventLogPanel";
import StatsPanel from "@/components/StatsPanel";
import DeviceHistoryPanel from "@/components/DeviceHistoryPanel";
import { Zap } from "lucide-react";

export default function Dashboard() {
  const { device, alerts, eventLog, isLoading, pollCount, serverConnected, lastFetchTime, deviceHistory, dismissAlert, sendCommand, refetch } = useDeviceData();

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      {/* Alert Toasts */}
      <AlertToast alerts={alerts} onDismiss={dismissAlert} />

      {/* ── Header ── */}
      <header
        className="sticky top-0 z-40 px-6 py-4 flex items-center justify-between"
        style={{
          background: "rgba(3,7,18,0.85)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, rgba(14,165,233,0.3), rgba(6,182,212,0.1))",
              border: "1px solid var(--border-glow)",
            }}
          >
            <Zap className="w-5 h-5" style={{ color: "var(--accent-blue)" }} />
          </div>
          <div>
            <h1
              className="text-base font-black mono uppercase tracking-wider leading-tight gradient-text"
            >
              Smart Lighting System
            </h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              ESP32-S3 · IoT Motion Control Dashboard
            </p>
          </div>
        </div>

        {/* Live indicator */}
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full status-online"
            style={{ background: device.online ? "var(--accent-green)" : "var(--motion-active)" }}
          />
          <span className="text-xs mono hidden sm:block" style={{ color: "var(--text-muted)" }}>
            {isLoading ? "Syncing…" : serverConnected ? `LIVE · 3s poll` : "SERVER OFFLINE"}
          </span>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">

        {/* Status Bar */}
        <div className="fade-in-1">
          <StatusBar
            device={device}
            pollCount={pollCount}
            isLoading={isLoading}
            serverConnected={serverConnected}
            lastFetchTime={lastFetchTime}
            onRefresh={refetch}
            onRestart={() => sendCommand("restart")}
          />
        </div>

        {/* Stats Row */}
        <StatsPanel device={device} events={eventLog} />

        {/* ── Sensor Cards Row ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 fade-in-3">
          <MotionCard device={device} />
          <LEDCard device={device} />
          <BuzzerCard device={device} onTestAlarm={() => sendCommand("test_alarm")} />
        </div>

        {/* ── Bottom Row: Event Log & History ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 fade-in-4">
          <EventLogPanel events={eventLog} />
          <DeviceHistoryPanel 
            history={deviceHistory} 
            serverConnected={serverConnected}
            lastFetchTime={lastFetchTime}
          />
        </div>

        {/* Footer */}
        <div className="text-center pb-4">
          <p className="text-xs mono" style={{ color: "var(--text-muted)" }}>
            SmartHub Lite API · PIR(20) · LED(1) · BUZ(2) · Polling every 3s · History: {deviceHistory.length} entries
          </p>
        </div>
      </main>
    </div>
  );
}
