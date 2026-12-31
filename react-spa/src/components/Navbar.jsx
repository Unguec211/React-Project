import { useState } from "react";
import { Link, NavLink } from "react-router";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const linkClass = ({ isActive }) =>
        `transition-colors hover:text-lime-300 ${isActive ? "text-lime-300" : "text-white/75"}`;

    return (
        <header className="relative z-10 bg-[#17211c] text-white">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8" aria-label="Main navigation">
                <Link className="flex items-center gap-2 font-bold tracking-tight" to="/" aria-label="Sole District home" onClick={() => setMenuOpen(false)}>
                    <span className="grid size-8 place-items-center rounded-full bg-[#c9f36a] text-sm text-[#17211c]" aria-hidden="true">S</span>
                    <span className="text-lg">SOLE<span className="text-[#c9f36a]">DISTRICT</span></span>
                </Link>
                <button
                    className="grid size-10 place-items-center rounded-lg border border-white/20 text-xl md:hidden"
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? "×" : "☰"}
                </button>
                <div className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-5 border-t border-white/10 bg-[#17211c] px-5 py-5 text-sm md:static md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}>
                    <NavLink className={linkClass} to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
                    <NavLink className={linkClass} to="/products" onClick={() => setMenuOpen(false)}>Shop</NavLink>
                    <NavLink className={linkClass} to="/about" onClick={() => setMenuOpen(false)}>Our story</NavLink>
                    <NavLink className="rounded-full bg-[#c9f36a] px-5 py-2.5 text-center font-semibold text-[#17211c] transition-colors hover:bg-white" to="/login" onClick={() => setMenuOpen(false)}>Sign in</NavLink>
                </div>
            </nav>
        </header>
    );
}
export default Navbar;
