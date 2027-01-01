
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Bell, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function Header() {
  const { theme, toggleTheme } = useTheme();
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();
    navigate(`/employees?search=${encodeURIComponent(search)}`);
  }

  return (
    <header className="header">
      <form className="header-search" onSubmit={handleSearch}>
        <Search size={20} />
        <input
          type="search"
          placeholder="Search employees..."
          aria-label="Search employees"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </form>

      <div className="header-actions">
        <button
          className="icon-button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title="Toggle theme"
        >
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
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
