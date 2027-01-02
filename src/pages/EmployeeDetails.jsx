
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Briefcase,
  Building2,
  User,
  Pencil,
  Hash,
} from "lucide-react";

import { useEmployees } from "../context/EmployeeContext";

function EmployeeDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { employees } = useEmployees();

  const employee = employees.find(
    (item) => String(item.id) === id
  );

  if (!employee) {
    return (
      <div className="page-content">
        <h2>Employee not found</h2>
        <button
          className="primary-btn"
          onClick={() => navigate("/employees")}
        >
          <ArrowLeft size={18} />
          Back to Employees
        </button>
      </div>
    );
  }

  const details = [
    {
      label: "Employee ID",
      value: employee.id,
      icon: Hash,
    },
    {
      label: "Email Address",
      value: employee.email,
      icon: Mail,
    },
    {
      label: "Department",
      value: employee.department,
      icon: Building2,
    },
    {
      label: "Position",
      value: employee.position || employee.role || "Not specified",
      icon: Briefcase,
    },
    {
      label: "Employment Status",
      value: employee.status,
      icon: User,
    },
  ];

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <button
            className="primary-btn"
            onClick={() => navigate("/employees")}
          >
            <ArrowLeft size={18} />
            Back to Employees
          </button>
        </div>

        <button
          className="primary-btn"
          onClick={() => navigate("/employees")}
        >
          <Pencil size={17} />
          Edit Employee
        </button>
      </div>

      <div className="employee-form-container">
        <div className="employee-details-heading">
          <div className="employee-avatar">
            {employee.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h1>{employee.name}</h1>
            <p>{employee.position || employee.role}</p>

            <span
              className={`status-badge ${employee.status
                .toLowerCase()
                .replace(" ", "-")}`}
            >
              {employee.status}
            </span>
          </div>
        </div>

        <h2>Personal Information</h2>

        <div className="employee-details-grid">
          {details.map((detail) => {
            const Icon = detail.icon;

            return (
              <div className="employee-detail-item" key={detail.label}>
                <Icon size={20} />
                <div>
                  <span>{detail.label}</span>
                  <strong>{detail.value}</strong>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetails;
