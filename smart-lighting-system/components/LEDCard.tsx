"use client";

import { DeviceState } from "@/lib/types";
import { Lightbulb } from "lucide-react";

interface Props {
  device: DeviceState;
}

export default function LEDCard({ device }: Props) {
  // LED turns on when motion is detected (matching firmware: motion HIGH → LED HIGH)
  const isOn = device.data.motion === "DETECTED" && device.online;

  return (
    <div className="hud-card p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>
            LED Indicator
          </p>
          <h2 className="text-lg font-bold mono" style={{ color: "var(--text-primary)" }}>
            PIN 1
          </h2>
        </div>
        <Lightbulb
          className="w-6 h-6"
          style={{ color: isOn ? "var(--led-on)" : "var(--text-muted)" }}
        />
      </div>

      {/* LED Visual */}
      <div className="flex flex-col items-center gap-4 py-4">
        {/* Bulb glow wrapper */}
        <div
          className="relative flex items-center justify-center"
          style={{
            width: "100px",
            height: "100px",
          }}
        >
          {/* Ambient glow */}
          {isOn && (
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(245,158,11,0.25) 0%, transparent 70%)",
                transform: "scale(1.8)",
              }}
            />
          )}

          {/* Orb */}
          <div
            className={`led-orb ${isOn ? "led-on" : "led-off"}`}
            style={{ width: "80px", height: "80px" }}
          />

          {/* Filament cross when on */}
          {isOn && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="absolute"
                style={{
                  width: "2px",
                  height: "30px",
                  background: "rgba(255,255,200,0.5)",
                  borderRadius: "1px",
                }}
              />
              <div
                className="absolute"
                style={{
                  width: "30px",
                  height: "2px",
                  background: "rgba(255,255,200,0.5)",
                  borderRadius: "1px",
                }}
              />
            </div>
          )}
        </div>

        {/* State Label */}
        <div className="text-center">
          <div
            className="text-3xl font-black mono mb-1"
            style={{ color: isOn ? "var(--led-on)" : "var(--text-muted)" }}
          >
            {isOn ? "ON" : "OFF"}
          </div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            {isOn ? "Motion-activated" : "Standby mode"}
          </p>
        </div>
      </div>

      {/* Info row */}
      <div
        className="mt-4 pt-4 flex justify-between text-xs"
        style={{ borderTop: "1px solid var(--border)", color: "var(--text-muted)" }}
      >
        <span>GPIO Output</span>
        <span
          className="font-semibold mono"
          style={{ color: isOn ? "var(--led-on)" : "var(--text-muted)" }}
        >
          {isOn ? "3.3V HIGH" : "0V LOW"}
        </span>
      </div>
    </div>
  );
}
