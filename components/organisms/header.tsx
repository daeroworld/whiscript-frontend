import NavLogo from "../molecules/header/logo";
import NavMenu from "../molecules/header/menu";

export default function Header() {
    return (
        <header className="border-b bg-white shadow-sm">
            <div className="container mx-auto px-4 py-4">
              <nav className="flex items-center justify-between">
                
                <NavLogo></NavLogo>
                <NavMenu></NavMenu>
              </nav>
            </div>
          </header>
    )
}