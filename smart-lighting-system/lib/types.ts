export interface DeviceData {
  motion: "DETECTED" | "NO MOTION";
  alert: boolean;
  uptime: number;
  rssi: number;
}

export interface DeviceState {
  device_id: string;
  online: boolean;
  data: DeviceData;
  last_updated: string; // This will be the timestamp from API
}

// API Response types
export interface SmartHubStatusResponse {
  _id: string;
  device_id: string;
  data: DeviceData;
  timestamp: string;
  status: "online" | "offline";
}

export interface SmartHubHistoryItem {
  _id: string;
  device_id: string;
  data: DeviceData;
  timestamp: string;
  __v: number;
}

export interface AlertEvent {
  id: string;
  timestamp: Date;
  type: "motion" | "clear" | "online" | "offline" | "alarm_test" | "server_error";
  message: string;
  dismissed: boolean;
}

export interface EventLog {
  id: string;
  timestamp: Date;
  type: "motion" | "clear" | "online" | "offline" | "heartbeat" | "server_error";
  description: string;
}

export interface ServerStatus {
  connected: boolean;
  lastFetchTime: Date | null;
}
