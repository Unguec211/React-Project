import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


function MainLayout() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="w-full flex-1">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
export default MainLayout;


