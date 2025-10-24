import React from "react";
import { EmployeProvider } from "./EmployeContext.jsx";
import Employes from "./Employes.jsx";
import "./App.css";

function App() {
  return (
    <EmployeProvider>
      <Employes />
    </EmployeProvider>
  );
}

export default App;
