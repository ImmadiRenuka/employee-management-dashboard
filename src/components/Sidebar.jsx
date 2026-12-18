import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Settings,
  LogOut,
  UserPlus,
  BriefcaseBusiness,
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Employees", path: "/employees", icon: Users },
    { name: "Add Employee", path: "/employees/add", icon: UserPlus },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <BriefcaseBusiness size={28} />
        <h2>StaffSync</h2>
      </div>

      <p className="menu-label">MENU</p>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.name}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button className="nav-link">
          <Settings size={20} />
          <span>Settings</span>
        </button>

        <button className="nav-link">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;