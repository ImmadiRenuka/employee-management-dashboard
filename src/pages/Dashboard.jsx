
import {
  Users,
  UserCheck,
  UserMinus,
  UserPlus,
  ArrowRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";

function Dashboard() {
  const { employees } = useEmployees();
  const navigate = useNavigate();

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

  const recentEmployees = [...employees]
    .slice(-5)
    .reverse();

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
            View All <ArrowRight size={16} />
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Position</th>
                <th>Department</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentEmployees.map((employee) => (
                <tr
                  key={employee.id}
                  onClick={() => navigate(`/employees/${employee.id}`)}
                  style={{ cursor: "pointer" }}
                >
                  <td>
                    <div className="employee-name">
                      <div className="employee-avatar">
                        {employee.name.charAt(0).toUpperCase()}
                      </div>

                      <strong>{employee.name}</strong>
                    </div>
                  </td>

                  <td>{employee.position || employee.role || "N/A"}</td>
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

              <button
                className="primary-btn"
                onClick={() => navigate("/employees")}
              >
                Add Employee
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
