import NavLink from "@/components/atoms/navLink";

export default function NavMenu() {
  return (
    <nav className="flex items-center space-x-6">
      <NavLink href="/">Home</NavLink>
      <NavLink href="/editor">Editor</NavLink>
      <NavLink href="/about">About</NavLink>
    </nav>
  );
}