
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Plus, Eye, Pencil, Trash2, Users } from "lucide-react";

function Employees() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Aarav Sharma", email: "aarav@gmail.com", role: "Frontend Developer", department: "Engineering", status: "Active" },
    { id: 2, name: "Priya Reddy", email: "priya@gmail.com", role: "UI/UX Designer", department: "Design", status: "Active" },
    { id: 3, name: "Rahul Verma", email: "rahul@gmail.com", role: "Backend Developer", department: "Engineering", status: "On Leave" },
    { id: 4, name: "Sneha Patel", email: "sneha@gmail.com", role: "HR Manager", department: "Human Resources", status: "Active" },
    { id: 5, name: "Arjun Kumar", email: "arjun@gmail.com", role: "Data Analyst", department: "Analytics", status: "Inactive" },
  ]);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    department: "Engineering",
    status: "Active",
  });

  // Search and filter employees
  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" || employee.department === department;

    const matchesStatus =
      status === "All" || employee.status === status;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      role: "",
      department: "Engineering",
      status: "Active",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Delete employee
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmed) {
      setEmployees((previousEmployees) =>
        previousEmployees.filter((employee) => employee.id !== id)
      );
    }
  };

  // Add or update employee
  const handleAddEmployee = (event) => {
    event.preventDefault();

    if (editingId !== null) {
      setEmployees((previousEmployees) =>
        previousEmployees.map((employee) =>
          employee.id === editingId
            ? { ...employee, ...formData }
            : employee
        )
      );
    } else {
      const newEmployee = {
        id: Date.now(),
        ...formData,
      };

      setEmployees((previousEmployees) => [
        ...previousEmployees,
        newEmployee,
      ]);
    }

    resetForm();
  };

  // Edit employee
  const handleEdit = (employee) => {
    setFormData({
      name: employee.name,
      email: employee.email,
      role: employee.role,
      department: employee.department,
      status: employee.status,
    });

    setEditingId(employee.id);
    setShowForm(true);
  };

  return (
    <div className="employees-page">

      {/* Page Heading */}
      <div className="employees-heading">
        <div>
          <h1>Employee Directory</h1>
          <p>Manage and monitor your organization's employees.</p>
        </div>

        <button
          className="add-employee-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {/* Add and Edit Employee Form */}
      {showForm && (
        <div className="employee-form-container">
          <h2>{editingId !== null ? "Edit Employee" : "Add New Employee"}</h2>

          <form onSubmit={handleAddEmployee}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter employee name"
                value={formData.name}
                onChange={(event) =>
                  setFormData({ ...formData, name: event.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={(event) =>
                  setFormData({ ...formData, email: event.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Role</label>
              <input
                type="text"
                placeholder="Enter job role"
                value={formData.role}
                onChange={(event) =>
                  setFormData({ ...formData, role: event.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <select
                value={formData.department}
                onChange={(event) =>
                  setFormData({ ...formData, department: event.target.value })
                }
              >
                <option>Engineering</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>Human Resources</option>
                <option>Finance</option>
                <option>Analytics</option>
              </select>
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                value={formData.status}
                onChange={(event) =>
                  setFormData({ ...formData, status: event.target.value })
                }
              >
                <option>Active</option>
                <option>Inactive</option>
                <option>On Leave</option>
              </select>
            </div>

            <div className="form-actions">
              <button type="submit" className="add-employee-btn">
                {editingId !== null ? "Update Employee" : "Save Employee"}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and Filters */}
      <div className="employee-filters">
        <div className="employee-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
        >
          <option value="All">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="Design">Design</option>
          <option value="Human Resources">Human Resources</option>
          <option value="Analytics">Analytics</option>
        </select>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="On Leave">On Leave</option>
        </select>
      </div>

      {/* Employee Table */}
      <div className="employee-list-card">
        <div className="employee-list-heading">
          <h2>All Employees</h2>
          <span>{filteredEmployees.length} employees found</span>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <div className="employee-name">
                      <div className="employee-avatar">
                        {employee.name.charAt(0)}
                      </div>

                      <div>
                        <strong>{employee.name}</strong>
                        <p>{employee.email}</p>
                      </div>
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

                  <td>
                    <div className="employee-actions">
                      <button
                             aria-label={`View ${employee.name}`}
                              onClick={() =>
                              navigate(`/employees/${employee.id}`, {
                                state: { employee },
                                   })
                                        }
                                       >
                                  <Eye size={17} />
                                     </button>

                      <button
                        aria-label={`Edit ${employee.name}`}
                        onClick={() => handleEdit(employee)}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        aria-label={`Delete ${employee.name}`}
                        onClick={() => handleDelete(employee.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredEmployees.length === 0 && (
            <div className="empty-state">
              <Users size={35} />
              <h3>No employees found</h3>
              <p>Try changing your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Employees;
