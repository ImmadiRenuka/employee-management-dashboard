import { Search, Bell, Sun, Moon } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="header-search">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search employees..."
          aria-label="Search employees"
        />
      </div>

      <div className="header-actions">
        <button className="icon-button" aria-label="Toggle theme">
          <Sun size={20} />
        </button>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="profile">
          <div className="profile-avatar">R</div>
          <div className="profile-info">
            <strong>Renuka</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;