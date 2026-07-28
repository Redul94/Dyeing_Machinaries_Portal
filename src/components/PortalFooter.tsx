import Link from "next/link";

export default function PortalFooter() {
  return (
    <footer className="mt-8 border-t border-gray-300 py-5 text-center text-sm text-gray-500">
      <p className="font-medium">
        Auko-Tex Group — Internal Machinery Portal
      </p>

      <p className="mt-1">
  Developed &amp; Maintained by{" "}
  <Link
    href="/team"
    className="font-semibold text-[#735d00] hover:underline"
  >
    IT Department
  </Link>
</p>
    </footer>
  );
}