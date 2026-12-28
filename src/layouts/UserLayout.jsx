import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const UserLayout = () => {
    
    return (
        // At least screen height, with <main> taking the spare space:
        // short pages (e.g. product not found) keep the footer at the bottom instead of leaving white space under it
        <div className="flex min-h-dvh flex-col">
            <Navbar />
            <main className="flex-1">
                <Outlet />
                <ScrollRestoration />
            </main>
            <Footer />
        </div>
    )
}
export default UserLayout;