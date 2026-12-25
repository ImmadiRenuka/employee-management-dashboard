
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Briefcase, Building2, User } from "lucide-react";

function EmployeeDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const employee = location.state?.employee;

  if (!employee) {
    return (
      <div className="employee-details-page">
        <h2>Employee details not found</h2>
        <button onClick={() => navigate("/employees")}>
          Back to Employees
        </button>
      </div>
    );
  }

  return (
    <div className="employee-details-page">
      <button
        className="back-btn"
        onClick={() => navigate("/employees")}
      >
        <ArrowLeft size={18} />
        Back to Employees
      </button>

      <div className="employee-details-card">
        <div className="employee-profile">
          <div className="employee-details-avatar">
            {employee.name.charAt(0)}
          </div>

          <div>
            <h1>{employee.name}</h1>
            <p>{employee.role}</p>
            <span className={`status-badge ${employee.status.toLowerCase().replace(" ", "-")}`}>
              {employee.status}
            </span>
          </div>
        </div>

        <div className="employee-information">
          <h2>Employee Information</h2>

          <div className="detail-item">
            <Mail size={20} />
            <div>
              <span>Email Address</span>
              <strong>{employee.email}</strong>
            </div>
          </div>

          <div className="detail-item">
            <Briefcase size={20} />
            <div>
              <span>Job Role</span>
              <strong>{employee.role}</strong>
            </div>
          </div>

          <div className="detail-item">
            <Building2 size={20} />
            <div>
              <span>Department</span>
              <strong>{employee.department}</strong>
            </div>
          </div>

          <div className="detail-item">
            <User size={20} />
            <div>
              <span>Employee ID</span>
              <strong>{employee.id}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetails;
