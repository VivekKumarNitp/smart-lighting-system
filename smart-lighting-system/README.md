# 💡 Smart Lighting System — IoT Dashboard

A Next.js frontend dashboard for the **ESP32-S3 Motion Sensor** IoT device. Displays real-time motion detection, LED state, and buzzer status, with live alerts, event log, and device history tracking.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📐 Project Structure

```
smart-lighting-system/
├── app/
│   ├── globals.css          # Global styles, animations, design tokens
│   ├── layout.tsx           # Root layout with fonts
│   └── page.tsx             # Main dashboard page
│
├── components/
│   ├── AlertToast.tsx       # Slide-in alert notifications
│   ├── MotionCard.tsx       # PIR sensor card with radar animation
│   ├── LEDCard.tsx          # LED state card with glowing orb
│   ├── BuzzerCard.tsx       # Buzzer state card with wave animation
│   ├── StatusBar.tsx        # Device status, RSSI, uptime, server status
│   ├── StatsPanel.tsx       # Quick stats overview (4 mini cards)
│   ├── EventLogPanel.tsx    # Scrollable event timeline
│   └── DeviceHistoryPanel.tsx # Historical device data with timestamps
│
└── lib/
    ├── types.ts             # TypeScript interfaces & API response types
    └── useDeviceData.ts     # Custom hook: polling, state, events, history
```

---

## 🔌 IoT Device Mapping

| Sensor/Actuator | ESP32-S3 Pin | Dashboard Card     |
|----------------|--------------|-------------------|
| PIR Sensor     | GPIO 20      | Motion Card        |
| LED            | GPIO 1       | LED Card           |
| Buzzer         | GPIO 2       | Buzzer Card        |

**Logic (matches firmware):**
- **Motion DETECTED** → LED turns ON + Buzzer activates at 1000 Hz
- **No Motion** → LED OFF + Buzzer silent
- **Test Alarm** → Sends `test_alarm` command → Buzzer at 1500 Hz for 1s

---

## 🌐 API Integration

The dashboard **directly connects** to the SmartHub API every **3 seconds** for faster updates.

### API Endpoints Used:

```typescript
// Device Status (Real-time)
GET https://smarthublite.vercel.app/api/device/status?device_id=S3_Motion_Sensor

// Device History (Every 30s)
GET https://smarthublite.vercel.app/api/device/history?device_id=S3_Motion_Sensor

// Send Commands
POST https://smarthublite.vercel.app/api/device/command
```

### Configuration:
Update the device ID in `lib/useDeviceData.ts`:

```ts
const API_BASE = "https://smarthublite.vercel.app/api";
const DEVICE_ID = "S3_Motion_Sensor";
const POLL_INTERVAL = 3000; // 3 seconds
```

---

## ✨ Features

### 🔄 Real-time Monitoring
- 🚨 **Motion detection** with radar animation (3s updates)
- 💡 **LED state** with glowing orb visual
- 🔔 **Buzzer state** with sound-wave animation
- 📡 **Device status** — online/offline, RSSI signal bars, uptime

### 📊 Data & History
- 📈 **Device history** — Last 100 readings with timestamps
- 🔔 **Live alerts** for motion, clear, online/offline events
- 📋 **Event log** — Scrollable timeline of all events
- 🌐 **Server status** — Connection state & last fetch time

### 🎛️ Remote Control
- 🔔 **Test Alarm** — Trigger buzzer remotely
- 🔄 **Restart Device** — Reboot ESP32 remotely
- 🔄 **Manual Refresh** — Force data update

### 🛡️ Error Handling
- **Server disconnection alerts** — Clear indication when SmartHub is unreachable
- **Connection recovery** — Automatic reconnection with status updates
- **Offline resilience** — Graceful degradation when server is down

---

## 📱 Dashboard Layout

```
┌─────────────────────────────────────────────────────────┐
│ 🔌 Smart Lighting System                    🟢 LIVE·3s │
├─────────────────────────────────────────────────────────┤
│ 📊 Status Bar: Device ID | Server | Uptime | RSSI      │
├─────────────────────────────────────────────────────────┤
│ 📈 Stats: Motion Events | Uptime | Signal | Alerts     │
├─────────────────────────────────────────────────────────┤
│ 🚨 Motion Card  │ 💡 LED Card    │ 🔔 Buzzer Card      │
├─────────────────────────────────────────────────────────┤
│ 📋 Event Log              │ 📊 Device History          │
└─────────────────────────────────────────────────────────┘
```

---

## 🎨 Design System

- **Theme**: Dark HUD / industrial cyber aesthetic
- **Fonts**: Orbitron (display) + Exo 2 (body)
- **Colors**: Deep navy backgrounds, electric blue accents, red alerts
- **Animations**: Smooth transitions, radar sweeps, glowing effects

---

## 🔧 Technical Details

### Polling Strategy
- **Device Status**: Every 3 seconds (real-time updates)
- **Device History**: Every 30 seconds (background sync)
- **Auto-retry**: Failed requests don't break the UI

### Data Flow
```
SmartHub API → useDeviceData Hook → React State → UI Components
     ↓              ↓                    ↓           ↓
  Status &       Polling &           Live State   Visual
  History        Caching             Updates      Feedback
```

### Error States
- **Server Offline**: Shows "Unable to fetch data from server" with last fetch time
- **Device Offline**: Device marked offline, historical data still available
- **Network Issues**: Graceful fallback with connection status indicators

---

## 📦 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** (Full type safety)
- **Tailwind CSS** (Utility-first styling)
- **Lucide React** (Modern icons)
- **SmartHub API** (Direct integration)
- **ESP32-S3 / NimBLE / Arduino** (firmware side)

---

## 🚀 Deployment

The dashboard can be deployed to any platform that supports Next.js:

- **Vercel** (Recommended)
- **Netlify**
- **AWS Amplify**
- **Docker**

No server-side API routes needed — everything connects directly to SmartHub!
