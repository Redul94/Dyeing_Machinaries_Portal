"use client";

import { useEffect, useMemo, useState } from "react";
import machinesData from "@/data/machines.json";

import MachineTable from "@/components/MachineTable";
import PortalFooter from "@/components/PortalFooter";
import PortalHeader from "@/components/PortalHeader";
import SearchBar from "@/components/SearchBar";
import SummaryCards from "@/components/SummaryCards";

import type {
  Machine,
  MachineStatusResponse,
  StatusMap,
} from "@/types/machine";

const machines = machinesData as Machine[];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [machineStatuses, setMachineStatuses] =
    useState<StatusMap>({});
  const [lastChecked, setLastChecked] = useState("");
  const [statusError, setStatusError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadMachineStatuses() {
      try {
        setStatusError(false);

        const response = await fetch(
          "/api/machine-status",
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error(
            `Status request failed: ${response.status}`
          );
        }

        const data: MachineStatusResponse =
          await response.json();

        if (isMounted) {
          setMachineStatuses(data.statuses);
          setLastChecked(data.checkedAt);
        }
      } catch (error) {
        console.error(
          "Unable to check machine status:",
          error
        );

        if (isMounted) {
          setStatusError(true);
        }
      }
    }

    loadMachineStatuses();

    const intervalId = window.setInterval(
      loadMachineStatuses,
      30000
    );

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
    };
  }, []);

  const filteredMachines = useMemo(() => {
    const searchValue = searchTerm
      .toLowerCase()
      .trim();

    return machines.filter((machine) => {
      return (
        machine.name
          .toLowerCase()
          .includes(searchValue) ||
        machine.location
          .toLowerCase()
          .includes(searchValue) ||
        machine.ip
          .toLowerCase()
          .includes(searchValue) ||
        machine.category
          .toLowerCase()
          .includes(searchValue)
      );
    });
  }, [searchTerm]);

  const onlineCount = machines.filter(
    (machine) =>
      machineStatuses[String(machine.id)] ===
      "online"
  ).length;

  const offlineCount = machines.filter(
    (machine) =>
      machineStatuses[String(machine.id)] ===
      "offline"
  ).length;

  const unavailableCount = machines.filter(
    (machine) =>
      machineStatuses[String(machine.id)] ===
      "unavailable"
  ).length;

  return (
    <main className="min-h-screen bg-[#f4f4f4]">
      <PortalHeader />

      <div className="mx-auto max-w-7xl px-6 py-8">
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#1a1a1a]">
            All Machinery IP Address List
          </h2>

          <div className="mt-2 h-1 w-20 bg-[#d4af37]" />

          <p className="mt-4 text-gray-600">
            Access available machine interfaces from one
            central portal.
          </p>
        </section>

        <SummaryCards
          total={machines.length}
          online={onlineCount}
          offline={offlineCount}
          unavailable={unavailableCount}
        />

        <SearchBar
          searchTerm={searchTerm}
          shownCount={filteredMachines.length}
          totalCount={machines.length}
          lastChecked={lastChecked}
          statusError={statusError}
          onSearchChange={setSearchTerm}
        />

        <MachineTable
          machines={filteredMachines}
          machineStatuses={machineStatuses}
          searchTerm={searchTerm}
        />

        <PortalFooter />
      </div>
    </main>
  );
}