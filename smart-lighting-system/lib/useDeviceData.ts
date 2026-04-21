"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { DeviceState, AlertEvent, EventLog, SmartHubStatusResponse, SmartHubHistoryItem } from "@/lib/types";

const POLL_INTERVAL = 3000; // 3 seconds for faster updates
const API_BASE = "https://smarthublite.vercel.app/api";
const DEVICE_ID = "S3_Motion_Sensor";

const DEFAULT_STATE: DeviceState = {
  device_id: DEVICE_ID,
  online: false,
  data: { motion: "NO MOTION", alert: false, uptime: 0, rssi: -80 },
  last_updated: new Date().toISOString(),
};

export function useDeviceData() {
  const [device, setDevice] = useState<DeviceState>(DEFAULT_STATE);
  const [alerts, setAlerts] = useState<AlertEvent[]>([]);
  const [eventLog, setEventLog] = useState<EventLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pollCount, setPollCount] = useState(0);
  const [serverConnected, setServerConnected] = useState(true);
  const [lastFetchTime, setLastFetchTime] = useState<Date | null>(null);
  const [deviceHistory, setDeviceHistory] = useState<DeviceState[]>([]);

  const prevMotionRef = useRef<string | null>(null);
  const prevOnlineRef = useRef<boolean | null>(null);

  // Fetch device history from SmartHub API
  const fetchHistory = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/device/history?device_id=${DEVICE_ID}`, {
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(8000),
      });

      if (res.ok) {
        const historyData: SmartHubHistoryItem[] = await res.json();
        const formattedHistory = historyData.map((item) => ({
          device_id: item.device_id,
          online: true, // History entries are from when device was online
          data: item.data,
          last_updated: item.timestamp
        }));
        setDeviceHistory(formattedHistory.slice(0, 100)); // Keep last 100 entries
      }
    } catch (error) {
      console.log("Could not fetch history:", error);
    }
  }, []);

  const addEvent = useCallback((type: EventLog["type"], description: string) => {
    setEventLog((prev) => [
      { id: crypto.randomUUID(), timestamp: new Date(), type, description },
      ...prev.slice(0, 49), // keep last 50 events
    ]);
  }, []);

  const addAlert = useCallback((type: AlertEvent["type"], message: string) => {
    const id = crypto.randomUUID();
    setAlerts((prev) => [
      { id, timestamp: new Date(), type, message, dismissed: false },
      ...prev.slice(0, 9), // keep max 10 alerts
    ]);
    // Auto-dismiss after 6 seconds
    setTimeout(() => {
      setAlerts((prev) => prev.filter((a) => a.id !== id));
    }, 6000);
  }, []);

  const dismissAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/device/status?device_id=${DEVICE_ID}`, {
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(8000),
      });

      if (!res.ok) {
        throw new Error(`SmartHub API returned ${res.status}: ${res.statusText}`);
      }
      
      const data: SmartHubStatusResponse = await res.json();
      
      setDevice({
        device_id: data.device_id || DEVICE_ID,
        online: data.status === "online",
        data: data.data || DEFAULT_STATE.data,
        last_updated: data.timestamp || new Date().toISOString()
      });
      
      setPollCount((c) => c + 1);
      setServerConnected(true);
      setLastFetchTime(new Date());
      
      // Add current reading to local history (for real-time updates)
      setDeviceHistory((prev) => {
        const newEntry = { 
          device_id: data.device_id || DEVICE_ID,
          online: data.status === "online",
          data: data.data || DEFAULT_STATE.data,
          last_updated: data.timestamp || new Date().toISOString()
        };
        
        // Check if this is a new entry (different timestamp)
        if (prev.length === 0 || prev[0].last_updated !== newEntry.last_updated) {
          return [newEntry, ...prev.slice(0, 99)];
        }
        return prev;
      });

      // Show server reconnection alert
      if (!serverConnected) {
        addAlert("online", "✅ Reconnected to SmartHub server");
        addEvent("online", "Server connection restored");
      }

      // Detect motion change
      if (prevMotionRef.current !== null && prevMotionRef.current !== data.data?.motion) {
        if (data.data?.motion === "DETECTED") {
          addAlert("motion", "🚨 Motion detected in monitored area!");
          addEvent("motion", "Motion triggered — LED & buzzer activated");
        } else {
          addAlert("clear", "✅ Area is clear — No motion detected");
          addEvent("clear", "Area cleared — LED & buzzer deactivated");
        }
      }

      // Detect online/offline change
      const isOnline = data.status === "online";
      if (prevOnlineRef.current !== null && prevOnlineRef.current !== isOnline) {
        if (isOnline) {
          addAlert("online", "🟢 Device came online");
          addEvent("online", "Device reconnected to hub");
        } else {
          addAlert("offline", "🔴 Device went offline");
          addEvent("offline", "Device disconnected from hub");
        }
      }

      // Heartbeat log (every 2 polls)
      if (pollCount % 2 === 0 && isOnline) {
        addEvent("heartbeat", `Heartbeat — RSSI: ${data.data?.rssi || -80} dBm, Uptime: ${formatUptime(data.data?.uptime || 0)}`);
      }

      prevMotionRef.current = data.data?.motion || "NO MOTION";
      prevOnlineRef.current = isOnline;
    } catch (error) {
      setServerConnected(false);
      setDevice((prev) => ({ ...prev, online: false }));
      
      if (prevOnlineRef.current === true) {
        addAlert("offline", "⚠️ Unable to fetch data from SmartHub server");
        addEvent("offline", "Server connection failed - Unable to fetch device data");
      }
      prevOnlineRef.current = false;
    } finally {
      setIsLoading(false);
    }
  }, [addAlert, addEvent, pollCount]);

  const sendCommand = useCallback(async (action: string) => {
    try {
      const res = await fetch(`${API_BASE}/device/command`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          device_id: DEVICE_ID,
          command: { action },
        }),
        signal: AbortSignal.timeout(5000),
      });
      
      if (!res.ok) {
        throw new Error(`Command failed: ${res.status}`);
      }
      
      addEvent(
        action === "test_alarm" ? "motion" : "heartbeat",
        `Command sent: ${action}`
      );
      
      if (action === "test_alarm") {
        addAlert("alarm_test", "🔔 Test alarm triggered on device");
      }
    } catch (error) {
      console.error("Command failed:", error);
      addAlert("offline", "⚠️ Failed to send command to device");
      addEvent("offline", `Command failed: ${action}`);
    }
  }, [addAlert, addEvent]);

  useEffect(() => {
    fetchHistory(); // Fetch initial history
    fetchData(); // immediate first fetch
    const interval = setInterval(fetchData, POLL_INTERVAL);
    
    // Fetch history every 30 seconds
    const historyInterval = setInterval(fetchHistory, 30000);
    
    return () => {
      clearInterval(interval);
      clearInterval(historyInterval);
    };
  }, [fetchData, fetchHistory]);

  return { 
    device, 
    alerts, 
    eventLog, 
    isLoading, 
    pollCount, 
    serverConnected,
    lastFetchTime,
    deviceHistory,
    dismissAlert, 
    sendCommand, 
    refetch: fetchData 
  };
}

function formatUptime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h}h ${m}m ${s}s`;
}
