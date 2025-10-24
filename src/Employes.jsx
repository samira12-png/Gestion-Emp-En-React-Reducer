import React, { useContext, useState } from "react";
import { EmployeContext } from "./EmployeContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

export default function Employes() {
  const { employes, dispatch } = useContext(EmployeContext);
  const [form, setForm] = useState({
    id: null,
    nom: "",
    image: "",
    salaire: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nom.trim() || !form.salaire.trim()) return;

    if (isEditing) {
      dispatch({ type: "EDIT_EMPLOYE", payload: form });
      setIsEditing(false);
    } else {
      dispatch({
        type: "ADD_EMPLOYE",
        payload: { ...form, id: Date.now() },
      });
    }

    setForm({ id: null, nom: "", image: "", salaire: "" });
  };

  const handleEdit = (emp) => {
    setForm(emp);
    setIsEditing(true);
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4 employee-card">
        <h2 className="text-center mb-4 title">👔 Gestion des Employés</h2>

        {/* --- FORMULAIRE --- */}
        <form onSubmit={handleSubmit} className="mb-4">
          <div className="row g-3 align-items-center">
            <div className="col-md-3">
              <input
                type="text"
                className="form-control input-style"
                placeholder="Nom"
                value={form.nom}
                onChange={(e) => setForm({ ...form, nom: e.target.value })}
              />
            </div>

            <div className="col-md-3">
              <input
                type="number"
                className="form-control input-style"
                placeholder="Salaire"
                value={form.salaire}
                onChange={(e) => setForm({ ...form, salaire: e.target.value })}
              />
            </div>

            <div className="col-md-3">
              <input
                type="text"
                className="form-control input-style"
                placeholder="URL de l’image"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
            </div>

            <div className="col-md-3 d-grid">
              <button type="submit" className="btn btn-blue">
                {isEditing ? "Mettre à jour" : "Ajouter"}
              </button>
            </div>
          </div>
        </form>

        {/* --- TABLEAU --- */}
        {employes.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-hover align-middle employee-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Nom</th>
                  <th>Salaire (€)</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employes.map((emp, index) => (
                  <tr key={emp.id}>
                    <td>{index + 1}</td>
                    <td>
                      <img
                        src={
                          emp.image ||
                          "https://cdn-icons-png.flaticon.com/512/147/147144.png"
                        }
                        alt={emp.nom}
                        width="50"
                        className="rounded-circle"
                      />
                    </td>
                    <td>{emp.nom}</td>
                    <td>{emp.salaire}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-outline-brown me-2"
                        onClick={() => handleEdit(emp)}
                      >
                        ✏️
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() =>
                          dispatch({ type: "REMOVE_EMPLOYE", payload: emp.id })
                        }
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-muted">
            Aucun employé ajouté pour le moment.
          </p>
        )}

        {/* --- CLEAR BUTTON --- */}
        {employes.length > 0 && (
          <div className="text-center mt-3">
            <button
              className="btn btn-outline-light clear-btn"
              onClick={() => dispatch({ type: "CLEAR_EMPLOYES" })}
            >
              🧹 Tout effacer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
