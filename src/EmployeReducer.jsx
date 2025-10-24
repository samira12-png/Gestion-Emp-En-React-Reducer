export const employeReducer = (state, action) => {
  switch (action.type) {
    case "ADD_EMPLOYE":
      return { employes: [...state.employes, action.payload] };

    case "REMOVE_EMPLOYE":
      return {
        employes: state.employes.filter((emp) => emp.id !== action.payload),
      };

    case "EDIT_EMPLOYE":
      return {
        employes: state.employes.map((emp) =>
          emp.id === action.payload.id ? action.payload : emp
        ),
      };

    case "CLEAR_EMPLOYES":
      return { employes: [] };

    default:
      return state;
  }
};
