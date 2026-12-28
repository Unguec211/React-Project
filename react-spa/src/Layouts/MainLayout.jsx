import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

function MainLayout() {
    return (
        <>
            <Navbar />
            <main className="p-8">
                <Outlet />
            </main>
        </>
    );
}
export default MainLayout;


