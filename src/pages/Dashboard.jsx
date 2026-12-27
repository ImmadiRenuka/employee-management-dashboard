
import {
  Users,
  UserCheck,
  UserMinus,
  UserPlus,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";

function Dashboard() {
  const { employees } = useEmployees();
  const navigate = useNavigate();

  // Calculate statistics from shared employee data
  const stats = [
    {
      title: "Total Employees",
      value: employees.length,
      change: "Current team size",
      icon: Users,
      color: "blue",
    },
    {
      title: "Active Employees",
      value: employees.filter((emp) => emp.status === "Active").length,
      change: "Currently active",
      icon: UserCheck,
      color: "green",
    },
    {
      title: "On Leave",
      value: employees.filter((emp) => emp.status === "On Leave").length,
      change: "Currently on leave",
      icon: UserMinus,
      color: "orange",
    },
    {
      title: "Inactive Employees",
      value: employees.filter((emp) => emp.status === "Inactive").length,
      change: "Currently inactive",
      icon: UserPlus,
      color: "purple",
    },
  ];

  // Show the five most recently added employees
  const recentEmployees = [...employees].slice(-5).reverse();

  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>
            Welcome back! Here's what's happening in your organization.
          </p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={24} />
              </div>

              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
              <span>{stat.change}</span>
            </div>
          );
        })}
      </div>

      {/* Recent Employees */}
      <section className="recent-employees">
        <div className="section-heading">
          <div>
            <h2>Recent Employees</h2>
            <p>Recently added employees to your organization.</p>
          </div>

          <button
            className="view-all-btn"
            onClick={() => navigate("/employees")}
          >
            View All
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <div className="employee-name">
                      <div className="employee-avatar">
                        {employee.name.charAt(0)}
                      </div>

                      <strong>{employee.name}</strong>
                    </div>
                  </td>

                  <td>{employee.role}</td>
                  <td>{employee.department}</td>

                  <td>
                    <span
                      className={`status-badge ${employee.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {employee.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {recentEmployees.length === 0 && (
            <div className="empty-state">
              <Users size={35} />
              <h3>No employees yet</h3>
              <p>Add employees to see them here.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
