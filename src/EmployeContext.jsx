import React, { createContext, useReducer } from "react";
import { employeReducer } from "./EmployeReducer.jsx";

const initialState = {
  employes: [],
};

export const EmployeContext = createContext();

export const EmployeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(employeReducer, initialState);

  return (
    <EmployeContext.Provider value={{ employes: state.employes, dispatch }}>
      {children}
    </EmployeContext.Provider>
  );
};
