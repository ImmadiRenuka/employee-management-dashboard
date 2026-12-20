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
    </div>
  );
}

export default Dashboard;