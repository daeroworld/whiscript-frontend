import Link from "next/link";

export default function NavLink({ href, children }) {
  return (
    <Link href={href} className="text-gray-600 hover:text-gray-900 transition">
      {children}
    </Link>
  );
}