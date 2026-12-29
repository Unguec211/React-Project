import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


function MainLayout() {
    return (
        <>
            <Navbar />
            <main className="p-8">
                <Outlet />
            </main>
            <Footer />
        </>
    );
}
export default MainLayout;


