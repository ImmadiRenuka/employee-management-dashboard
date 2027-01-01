
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Mail, Briefcase, Building2, User } from "lucide-react";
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
        <button onClick={() => navigate("/employees")}>
          Back to Employees
        </button>
      </div>
    );
  }

  return (
    <div className="page-content">
      <button
        className="primary-btn"
        onClick={() => navigate("/employees")}
      >
        <ArrowLeft size={18} /> Back to Employees
      </button>

      <div className="employee-form-container">
        <h1>Employee Details</h1>

        <h2>{employee.name}</h2>

        <p><Mail size={18} /> Email: {employee.email}</p>
        <p><Building2 size={18} /> Department: {employee.department}</p>
        <p>
          <Briefcase size={18} /> Position: {employee.position || employee.role}
        </p>
        <p><User size={18} /> Status: {employee.status}</p>
      </div>
    </div>
  );
}

export default EmployeeDetails;
