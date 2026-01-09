import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <i className="fas fa-building"></i>
        <span>Accounts</span>
      </div>

      <nav className="sidebar-nav">

        <Link to="/" className="sidebar-link">
          <i className="fas fa-plus-circle"></i>
          <span>Create Company</span>
        </Link>

        <Link to="/ledger" className="sidebar-link">
          <i className="fas fa-book"></i>
          <span>Ledger</span>
        </Link>

        <Link to="/inventory" className="sidebar-link">
          <i className="fas fa-boxes"></i>
          <span>Inventory</span>
        </Link>

        <Link to="/voucher" className="sidebar-link">
          <i className="fas fa-file-invoice"></i>
          <span>Voucher Entry</span>
        </Link>

        <Link to="/reports" className="sidebar-link">
          <i className="fas fa-chart-line"></i>
          <span>Reports</span>
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
