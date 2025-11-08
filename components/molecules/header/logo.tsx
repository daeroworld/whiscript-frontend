import H1 from "../../atoms/h1";
import Logo from "../../atoms/logo";
import Link from "next/link";

export default function NavLogo() {
  return (
    <div className="flex items-center space-x-2">
        <Link href="/">
            <Logo/>
        </Link>
        <H1></H1>
        </div>
  );
}