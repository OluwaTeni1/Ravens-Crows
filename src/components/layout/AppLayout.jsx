import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";
import Footer from "./Footer";

export default function AppLayout() {
  return (
    <div className="app">
      <Sidebar />
      <MobileNav />
      <div className="content">
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
