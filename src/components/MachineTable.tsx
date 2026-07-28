import StatusBadge from "@/components/StatusBadge";
import type {
  Machine,
  MachineState,
  StatusMap,
} from "@/types/machine";

interface MachineTableProps {
  machines: Machine[];
  machineStatuses: StatusMap;
  searchTerm: string;
}

export default function MachineTable({
  machines,
  machineStatuses,
  searchTerm,
}: MachineTableProps) {
  return (
    <section className="overflow-hidden border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-[#1a1a1a] text-white">
            <tr>
              <th className="px-4 py-4 text-left text-sm font-semibold">
                SL
              </th>

              <th className="px-4 py-4 text-left text-sm font-semibold">
                Machine Name
              </th>

              <th className="px-4 py-4 text-left text-sm font-semibold">
                Location
              </th>

              <th className="px-4 py-4 text-left text-sm font-semibold">
                IP Address
              </th>

              <th className="px-4 py-4 text-left text-sm font-semibold">
                Category
              </th>

              <th className="px-4 py-4 text-left text-sm font-semibold">
                Status
              </th>

              <th className="px-4 py-4 text-left text-sm font-semibold">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {machines.length > 0 ? (
              machines.map((machine, index) => {
                const hasLink = machine.url.trim() !== "";

                const status: MachineState =
                  machineStatuses[String(machine.id)] ??
                  "checking";

                return (
                  <tr
                    key={machine.id}
                    className={`border-b border-gray-200 transition hover:bg-[#fff8df] ${
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-gray-50"
                    }`}
                  >
                    <td className="px-4 py-4 text-sm font-semibold text-gray-700">
                      {machine.id}
                    </td>

                    <td className="px-4 py-4 font-semibold text-[#1a1a1a]">
                      {machine.name}
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-600">
                      {machine.location}
                    </td>

                    <td className="px-4 py-4 font-mono text-sm text-gray-700">
                      {machine.ip}
                    </td>

                    <td className="px-4 py-4">
                      <span className="inline-block border border-[#d4af37] bg-[#fff8df] px-3 py-1 text-xs font-semibold text-[#735d00]">
                        {machine.category}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <StatusBadge status={status} />
                    </td>

                    <td className="px-4 py-4">
                      {hasLink ? (
                        <a
                          href={machine.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center bg-[#d4af37] px-4 py-2 text-sm font-bold text-black transition hover:bg-[#b99625]"
                        >
                          Open
                        </a>
                      ) : (
                        <span className="text-sm font-semibold text-red-600">
                          No Link
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-gray-500"
                >
                  No machinery found for “{searchTerm}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}