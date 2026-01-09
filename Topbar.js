function Topbar({ title, toggleMenu }) {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <span className="menu-icon" onClick={toggleMenu}>
          ☰
        </span>
        <h4>{title}</h4>
      </div>

      <span>👤 Admin</span>
    </div>
  );
}

export default Topbar;
