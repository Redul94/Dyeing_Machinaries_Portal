import type { MachineState } from "@/types/machine";

interface StatusBadgeProps {
  status: MachineState;
}

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  if (status === "online") {
    return (
      <span className="inline-flex items-center gap-2 text-sm font-medium text-green-700">
        <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
        Online
      </span>
    );
  }

  if (status === "offline") {
    return (
      <span className="inline-flex items-center gap-2 text-sm font-medium text-red-700">
        <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
        Offline
      </span>
    );
  }

  if (status === "unavailable") {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-gray-500">
        <span className="h-2.5 w-2.5 rounded-full bg-gray-400" />
        No URL
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 text-sm text-gray-500">
      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-gray-400" />
      Checking
    </span>
  );
}