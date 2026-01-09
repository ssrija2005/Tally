import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function Layout({ title, children }) {
  const [menuOpen, setMenuOpen] = useState(true);

  return (
    <div className="layout">
      {menuOpen && <Sidebar />}

      <div className="main">
        <Topbar
          title={title}
          toggleMenu={() => setMenuOpen(!menuOpen)}
        />

        <div className="content">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;
