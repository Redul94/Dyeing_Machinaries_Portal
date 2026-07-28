interface SummaryCardsProps {
  total: number;
  online: number;
  offline: number;
  unavailable: number;
}

export default function SummaryCards({
  total,
  online,
  offline,
  unavailable,
}: SummaryCardsProps) {
  return (
    <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="border-l-4 border-[#d4af37] bg-white p-5 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
          Total Machines
        </p>

        <p className="mt-2 text-3xl font-bold text-[#1a1a1a]">
          {total}
        </p>
      </div>

      <div className="border-l-4 border-green-600 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
          Online
        </p>

        <p className="mt-2 text-3xl font-bold text-green-600">
          {online}
        </p>
      </div>

      <div className="border-l-4 border-red-600 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
          Offline
        </p>

        <p className="mt-2 text-3xl font-bold text-red-600">
          {offline}
        </p>
      </div>

      <div className="border-l-4 border-gray-400 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
          No URL
        </p>

        <p className="mt-2 text-3xl font-bold text-gray-500">
          {unavailable}
        </p>
      </div>
    </section>
  );
}