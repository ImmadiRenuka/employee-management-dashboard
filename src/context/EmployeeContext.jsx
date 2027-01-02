
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const EmployeeContext = createContext();

const initialEmployees = [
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
];

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState(() => {
    try {
      const savedEmployees = localStorage.getItem("employees");

      if (savedEmployees) {
        const parsedEmployees = JSON.parse(savedEmployees);

        if (Array.isArray(parsedEmployees)) {
          return parsedEmployees.map((employee) => ({
            ...employee,
            position: employee.position || employee.role || "",
          }));
        }
      }
    } catch (error) {
      console.error("Error loading employees:", error);
    }

    return initialEmployees;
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
