"use client";

import { DeviceState } from "@/lib/types";

interface Props {
  device: DeviceState;
}

export default function MotionCard({ device }: Props) {
  const isMotion = device.data.motion === "DETECTED";

  return (
    <div className={`hud-card bracket-corner p-6 ${isMotion ? "motion-active-card" : ""}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>
            PIR Motion Sensor
          </p>
          <h2 className="text-lg font-bold mono" style={{ color: "var(--text-primary)" }}>
            PIN 20
          </h2>
        </div>
        <div
          className="text-xs font-bold px-3 py-1 rounded-full border mono"
          style={{
            color: isMotion ? "var(--motion-active)" : "var(--accent-green)",
            borderColor: isMotion ? "var(--motion-active)" : "var(--accent-green)",
            background: isMotion ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
          }}
        >
          {isMotion ? "TRIGGERED" : "CLEAR"}
        </div>
      </div>

      {/* Radar */}
      <div className="flex justify-center mb-6">
        <div className="relative w-40 h-40">
          {/* Radar rings */}
          {[1, 0.65, 0.35].map((scale, i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full border"
              style={{
                borderColor: isMotion ? "rgba(239,68,68,0.3)" : "rgba(14,165,233,0.2)",
                transform: `scale(${scale})`,
                top: "50%",
                left: "50%",
                marginTop: `-${scale * 80}px`,
                marginLeft: `-${scale * 80}px`,
                width: `${scale * 160}px`,
                height: `${scale * 160}px`,
                position: "absolute",
              }}
            />
          ))}

          {/* Center dot */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{
                background: isMotion ? "var(--motion-active)" : "var(--accent-blue)",
                boxShadow: isMotion
                  ? "0 0 12px var(--motion-active)"
                  : "0 0 12px var(--accent-blue)",
              }}
            />
          </div>

          {/* Sweep SVG */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 160 160">
            <defs>
              <radialGradient id={`sweepGrad${isMotion ? "r" : "b"}`} cx="50%" cy="100%" r="100%">
                <stop
                  offset="0%"
                  stopColor={isMotion ? "#ef4444" : "#0ea5e9"}
                  stopOpacity="0.6"
                />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g
              className="radar-sweep"
              style={{ transformOrigin: "80px 80px" }}
            >
              <path
                d="M80 80 L80 10 A70 70 0 0 1 148 80 Z"
                fill={`url(#sweepGrad${isMotion ? "r" : "b"})`}
              />
            </g>
          </svg>

          {/* Ping on motion */}
          {isMotion && (
            <>
              <div
                className="radar-ping absolute rounded-full border-2"
                style={{
                  borderColor: "var(--motion-active)",
                  width: "40px",
                  height: "40px",
                  top: "50%",
                  left: "50%",
                  marginTop: "-20px",
                  marginLeft: "-20px",
                }}
              />
              <div
                className="radar-ping absolute rounded-full border-2"
                style={{
                  borderColor: "var(--motion-active)",
                  width: "40px",
                  height: "40px",
                  top: "50%",
                  left: "50%",
                  marginTop: "-20px",
                  marginLeft: "-20px",
                  animationDelay: "0.3s",
                }}
              />
            </>
          )}
        </div>
      </div>

      {/* Status text */}
      <div className="text-center">
        <p
          className="text-2xl font-black mono neon-text"
          style={{ color: isMotion ? "var(--motion-active)" : "var(--accent-green)" }}
        >
          {isMotion ? "MOTION DETECTED" : "NO MOTION"}
        </p>
        <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
          {device.online
            ? `Last update: ${new Date(device.last_updated).toLocaleTimeString()}`
            : "Device offline"}
        </p>
      </div>
    </div>
  );
}
