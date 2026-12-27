
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const EmployeeContext = createContext();

const initialEmployees = [
  { id: 1, name: "Aarav Sharma", email: "aarav@gmail.com", role: "Frontend Developer", department: "Engineering", status: "Active" },
  { id: 2, name: "Priya Reddy", email: "priya@gmail.com", role: "UI/UX Designer", department: "Design", status: "Active" },
  { id: 3, name: "Rahul Verma", email: "rahul@gmail.com", role: "Backend Developer", department: "Engineering", status: "On Leave" },
  { id: 4, name: "Sneha Patel", email: "sneha@gmail.com", role: "HR Manager", department: "Human Resources", status: "Active" },
  { id: 5, name: "Arjun Kumar", email: "arjun@gmail.com", role: "Data Analyst", department: "Analytics", status: "Inactive" },
];

export function EmployeeProvider({ children }) {

  const [employees, setEmployees] = useState(() => {
    try {
      const savedEmployees = localStorage.getItem("employees");

      return savedEmployees
        ? JSON.parse(savedEmployees)
        : initialEmployees;
    } catch {
      return initialEmployees;
    }
  });

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  return (
    <EmployeeContext.Provider value={{ employees, setEmployees }}>
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees() {
  return useContext(EmployeeContext);
}
