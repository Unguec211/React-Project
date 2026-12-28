import { Link } from "react-router";
function Navbar() {
    return(
        <nav className="flex justify-between bg-slate-900 p-4 items-center text-white">
            <h1 className="font-bold ">
                RAPP
            </h1>
            <div className="text-sm flex gap-4 ">
                <Link className="hover:text-orange-200" to="/">Home</Link>
                <Link className="hover:text-orange-200" to="/products">Products</Link>
                <Link className="hover:text-orange-200" to="/about">About</Link>
                <Link className="hover:text-orange-200" to="/login">Login</Link>
            </div>
        </nav>
    );
}
export default Navbar;
