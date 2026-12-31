import { Link } from "react-router";

function Footer() {
    return (
        <footer className="bg-[#17211c] text-white">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
                <div>
                    <Link className="text-lg font-bold tracking-tight" to="/">SOLE<span className="text-[#c9f36a]">DISTRICT</span></Link>
                    <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">
                        Good shoes, good stories. Discover authentic sneakers selected for the way you move.
                    </p>
                </div>
                <div>
                    <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#c9f36a]">Explore</h2>
                    <div className="mt-4 flex flex-col gap-3 text-sm text-white/70">
                        <Link className="hover:text-white" to="/products">Shop sneakers</Link>
                        <Link className="hover:text-white" to="/about">Our story</Link>
                        <Link className="hover:text-white" to="/login">Sign in</Link>
                    </div>
                </div>
                <div>
                    <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#c9f36a]">Find us</h2>
                    <p className="mt-4 text-sm leading-6 text-white/70">Kampala, Uganda<br /><a className="hover:text-white" href="mailto:hello@soledistrict.ug">hello@soledistrict.ug</a></p>
                </div>
            </div>
            <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/45 sm:px-8">
                © {new Date().getFullYear()} Sole District. Step out your way.
            </div>
        </footer>
    );
}
export default Footer;
