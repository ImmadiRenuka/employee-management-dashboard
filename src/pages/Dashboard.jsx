import {
  Users,
  UserCheck,
  UserMinus,
  UserPlus,
} from "lucide-react";

function Dashboard() {
  const stats = [
    {
      title: "Total Employees",
      value: "248",
      change: "+12%",
      icon: Users,
      color: "blue",
    },
    {
      title: "Active Employees",
      value: "220",
      change: "+8%",
      icon: UserCheck,
      color: "green",
    },
    {
      title: "On Leave",
      value: "18",
      change: "This month",
      icon: UserMinus,
      color: "orange",
    },
    {
      title: "New Employees",
      value: "10",
      change: "+5%",
      icon: UserPlus,
      color: "purple",
    },
  ];

  const employees = [
    { id: 1, name: "Aarav Sharma", role: "Frontend Developer", department: "Engineering", status: "Active" },
    { id: 2, name: "Priya Reddy", role: "UI/UX Designer", department: "Design", status: "Active" },
    { id: 3, name: "Rahul Verma", role: "Backend Developer", department: "Engineering", status: "On Leave" },
    { id: 4, name: "Sneha Patel", role: "HR Manager", department: "Human Resources", status: "Active" },
    { id: 5, name: "Arjun Kumar", role: "Data Analyst", department: "Analytics", status: "Inactive" },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here's what's happening in your organization.</p>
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

          <button className="view-all-btn">View All</button>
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
              {employees.map((employee) => (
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
        </div>
      </section>
    </div>
  );
}

export default Dashboard;