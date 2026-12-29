import { Link } from "react-router";

function Footer() {
    return (

        <>
        <section className="grid grid-cols-2 bg-slate-900 text-white p-4 gap-4">
            <div className="flex gap-4 flex-col">
                <h2 className="font-bold text-orange-200 text-2xl">
                    Never Miss a Drop.
                </h2>
                <p>
                    Subscribe for early access to restocks, exclusive discounts, and weekly style edits.
                </p>
            </div>
            <div className="flex flex-col gap-4">
                   <h2 className="font-bold text-orange-200 text-xl">
                    Never Miss a Drop.
                </h2>
                 <div className="flex flex-col">
                <Link className="hover:text-orange-200" to="/">Home</Link>
                <Link className="hover:text-orange-200" to="/products">Products</Link>
                <Link className="hover:text-orange-200" to="/about">About</Link>
                <Link className="hover:text-orange-200" to="/login">Login</Link>
            </div>
            </div>
        </section>

        </>
    );
}
export default Footer;
