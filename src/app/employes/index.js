"use client";

import { useState, useEffect } from "react";
import { getEmployers, addEmployer } from "@/services/employerService";

export default function ListeEmployes() {
  const [employes, setEmployes] = useState([]);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    poste: ""
  });

  // Charger la liste au montage du composant
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getEmployers();
        setEmployes(data);
      } catch (error) {
        console.error("Erreur lors du chargement des employés :", error);
      }
    }
    fetchData();
  }, []);

  // Gérer la saisie dans le formulaire
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Ajouter un employé via API + mise à jour state
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newEmp = await addEmployer(formData);
      setEmployes([...employes, newEmp]);
      setFormData({ nom: "", prenom: "", email: "", poste: "" });
    } catch (error) {
      console.error("Erreur lors de l'ajout :", error);
      alert("Impossible d'ajouter l'employé. Vérifiez les données.");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Liste des employés</h1>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-2 gap-4">
        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={formData.nom}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <input
          type="text"
          name="prenom"
          placeholder="Prénom"
          value={formData.prenom}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <input
          type="text"
          name="poste"
          placeholder="Poste"
          value={formData.poste}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <button
          type="submit"
          className="col-span-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Ajouter l’employé
        </button>
      </form>

      {/* Tableau */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100 text-black text-left">
            <th className="p-2 border">Nom</th>
            <th className="p-2 border">Prénom</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Poste</th>
          </tr>
        </thead>
        <tbody>
          {employes.map((emp) => (
            <tr key={emp.id}>
              <td className="p-2 border">{emp.nom}</td>
              <td className="p-2 border">{emp.prenom}</td>
              <td className="p-2 border">{emp.email}</td>
              <td className="p-2 border">{emp.poste}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
