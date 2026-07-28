export default function PortalHeader() {
  return (
    <header className="border-b-4 border-[#d4af37] bg-[#111111] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
            Auko-Tex Group
          </p>

          <h1 className="mt-1 text-2xl font-bold md:text-3xl">
            Machinery Central Portal
          </h1>
        </div>

        <div className="hidden text-right md:block">
          <p className="text-sm text-gray-400">
            Internal IT System
          </p>

          <p className="font-semibold text-white">
            24/7 Machine Access
          </p>
        </div>
      </div>
    </header>
  );
}