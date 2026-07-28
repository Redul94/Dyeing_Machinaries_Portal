export interface Machine {
  id: number;
  name: string;
  location: string;
  ip: string;
  url: string;
  category: string;
  manual: string;
  remarks: string;
}

export type MachineState =
  | "checking"
  | "online"
  | "offline"
  | "unavailable";

export type StatusMap = Record<string, MachineState>;

export interface MachineStatusResponse {
  checkedAt: string;
  statuses: StatusMap;
}