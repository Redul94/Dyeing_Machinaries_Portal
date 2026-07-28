interface SearchBarProps {
  searchTerm: string;
  shownCount: number;
  totalCount: number;
  lastChecked: string;
  statusError: boolean;
  onSearchChange: (value: string) => void;
}

export default function SearchBar({
  searchTerm,
  shownCount,
  totalCount,
  lastChecked,
  statusError,
  onSearchChange,
}: SearchBarProps) {
  return (
    <section className="mb-5 bg-white p-4 shadow-sm">
      <label
        htmlFor="machine-search"
        className="mb-2 block text-sm font-semibold text-gray-700"
      >
        Search Machinery
      </label>

      <input
        id="machine-search"
        type="search"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by machine name, IP, location or category..."
        className="w-full border border-gray-300 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
      />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-gray-500">
          Showing {shownCount} of {totalCount} machines
        </p>

        {lastChecked && (
          <p className="text-xs text-gray-400">
            Last status check:{" "}
            {new Date(lastChecked).toLocaleString()}
          </p>
        )}
      </div>

      {statusError && (
        <p className="mt-2 text-sm font-medium text-red-600">
          Unable to retrieve machine status. Check the status API and network
          connection.
        </p>
      )}
    </section>
  );
}