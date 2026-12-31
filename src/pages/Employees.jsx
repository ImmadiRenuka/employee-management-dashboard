import { useState } from "react";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Users,
} from "lucide-react";

function Employees() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Aarav Sharma",
      email: "aarav@gmail.com",
      department: "Development",
      position: "Frontend Developer",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Reddy",
      email: "priya@gmail.com",
      department: "Design",
      position: "UI/UX Designer",
      status: "Active",
    },
    {
      id: 3,
      name: "Rahul Verma",
      email: "rahul@gmail.com",
      department: "Development",
      position: "Backend Developer",
      status: "Active",
    },
    {
      id: 4,
      name: "Sneha Patel",
      email: "sneha@gmail.com",
      department: "HR",
      position: "HR Manager",
      status: "Inactive",
    },
    {
      id: 5,
      name: "Arjun Kumar",
      email: "arjun@gmail.com",
      department: "Marketing",
      position: "Marketing Executive",
      status: "Active",
    },
  ]);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    department: "",
    position: "",
  });

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" || employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter((employee) => employee.id !== id));
    }
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();

    const employee = {
      id: Date.now(),
      ...newEmployee,
      status: "Active",
    };

    setEmployees([...employees, employee]);

    setNewEmployee({
      name: "",
      email: "",
      department: "",
      position: "",
    });

    setShowForm(false);
  };

  return (
    <div className="employees-page">
      <div className="page-header">
        <div>
          <h1>Employees</h1>
          <p>Manage your organization's employees.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {showForm && (
        <form className="employee-form" onSubmit={handleAddEmployee}>
          <h2>Add New Employee</h2>

          <input
            type="text"
            placeholder="Full Name"
            value={newEmployee.name}
            onChange={(e) =>
              setNewEmployee({ ...newEmployee, name: e.target.value })
            }
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={newEmployee.email}
            onChange={(e) =>
              setNewEmployee({ ...newEmployee, email: e.target.value })
            }
            required
          />

          <input
            type="text"
            placeholder="Department"
            value={newEmployee.department}
            onChange={(e) =>
              setNewEmployee({
                ...newEmployee,
                department: e.target.value,
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Position"
            value={newEmployee.position}
            onChange={(e) =>
              setNewEmployee({ ...newEmployee, position: e.target.value })
            }
            required
          />

          <button type="submit" className="primary-btn">
            Save Employee
          </button>
        </form>
      )}

      <div className="employee-stats">
        <div className="stat-card">
          <Users size={25} />
          <div>
            <h3>{employees.length}</h3>
            <p>Total Employees</p>
          </div>
        </div>

        <div className="stat-card">
          <h3>{employees.filter((e) => e.status === "Active").length}</h3>
          <p>Active Employees</p>
        </div>
      </div>

      <div className="employee-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="All">All Departments</option>
          <option value="Development">Development</option>
          <option value="Design">Design</option>
          <option value="HR">HR</option>
          <option value="Marketing">Marketing</option>
        </select>
      </div>

      <div className="employee-table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Position</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <strong>{employee.name}</strong>
                    <small>{employee.email}</small>
                  </td>

                  <td>{employee.department}</td>
                  <td>{employee.position}</td>

                  <td>
                    <span
                      className={`status-badge ${employee.status.toLowerCase()}`}
                    >
                      {employee.status}
                    </span>
                  </td>

                  <td className="action-buttons">
                    <button
                      title="View"
                      onClick={() =>
                        (window.location.href = `/employees/${employee.id}`)
                      }
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      title="Edit"
                      onClick={() =>
                        alert("Edit feature can be added next.")
                      }
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      title="Delete"
                      onClick={() => handleDelete(employee.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="empty-state">
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Employees;