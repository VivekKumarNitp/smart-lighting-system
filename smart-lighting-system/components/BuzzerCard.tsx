"use client";

import { DeviceState } from "@/lib/types";
import { Volume2, VolumeX } from "lucide-react";

interface Props {
  device: DeviceState;
  onTestAlarm: () => void;
}

export default function BuzzerCard({ device, onTestAlarm }: Props) {
  // Buzzer activates when motion detected (matching firmware: tone(BUZZER_PIN, 1000))
  const isOn = device.data.motion === "DETECTED" && device.online;

  const rings = [1, 0.7, 0.45];

  return (
    <div className="hud-card p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>
            Buzzer / Alarm
          </p>
          <h2 className="text-lg font-bold mono" style={{ color: "var(--text-primary)" }}>
            PIN 2
          </h2>
        </div>
        {isOn ? (
          <Volume2 className="w-6 h-6" style={{ color: "var(--buzzer-on)" }} />
        ) : (
          <VolumeX className="w-6 h-6" style={{ color: "var(--text-muted)" }} />
        )}
      </div>

      {/* Buzzer visual */}
      <div className="flex flex-col items-center gap-4 py-4">
        <div className="relative flex items-center justify-center" style={{ width: "100px", height: "100px" }}>
          {/* Sound wave rings */}
          {isOn &&
            rings.map((scale, i) => (
              <div
                key={i}
                className="buzzer-ring absolute"
                style={{
                  width: `${scale * 90}px`,
                  height: `${scale * 90}px`,
                  borderColor: "rgba(139,92,246,0.4)",
                  animationDelay: `${i * 0.2}s`,
                  top: "50%",
                  left: "50%",
                  marginTop: `-${(scale * 90) / 2}px`,
                  marginLeft: `-${(scale * 90) / 2}px`,
                }}
              />
            ))}

          {/* Core circle */}
          <div
            className={`buzzer-ring ${isOn ? "buzzer-on" : "buzzer-off"}`}
            style={{ width: "60px", height: "60px", position: "relative" }}
          >
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                color: isOn ? "#8b5cf6" : "var(--text-muted)",
              }}
            >
              {isOn ? (
                <Volume2 className="w-7 h-7" />
              ) : (
                <VolumeX className="w-7 h-7" />
              )}
            </div>
          </div>
        </div>

        {/* State */}
        <div className="text-center">
          <div
            className="text-3xl font-black mono mb-1"
            style={{ color: isOn ? "#8b5cf6" : "var(--text-muted)" }}
          >
            {isOn ? "ACTIVE" : "SILENT"}
          </div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            {isOn ? "1000 Hz tone active" : "No alarm triggered"}
          </p>
        </div>
      </div>

      {/* Test button */}
      <button
        onClick={onTestAlarm}
        disabled={!device.online}
        className="w-full mt-4 py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-200 border mono"
        style={{
          borderColor: device.online ? "#8b5cf6" : "var(--border)",
          color: device.online ? "#8b5cf6" : "var(--text-muted)",
          background: device.online ? "rgba(139,92,246,0.08)" : "transparent",
          cursor: device.online ? "pointer" : "not-allowed",
        }}
        onMouseEnter={(e) => {
          if (device.online) {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(139,92,246,0.18)";
          }
        }}
        onMouseLeave={(e) => {
          if (device.online) {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(139,92,246,0.08)";
          }
        }}
      >
        🔔 Test Alarm
      </button>

      {/* Info row */}
      <div
        className="mt-3 pt-3 flex justify-between text-xs"
        style={{ borderTop: "1px solid var(--border)", color: "var(--text-muted)" }}
      >
        <span>PWM Tone</span>
        <span className="font-semibold mono" style={{ color: isOn ? "#8b5cf6" : "var(--text-muted)" }}>
          {isOn ? "1000 Hz" : "—"}
        </span>
      </div>
    </div>
  );
}
