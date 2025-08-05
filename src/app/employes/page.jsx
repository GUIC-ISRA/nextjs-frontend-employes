"use client";
import { useState, useEffect } from "react";
import { addEmployer, getEmployers, updateEmployer, deleteEmployer } from '@/services/employerService';

export default function ListeEmployes() {
  const [employes, setEmployes] = useState([]);
  const [formData, setFormData] = useState({ nom: "", prenom: "", email: "", poste: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    async function fetchEmployes() {
      try {
        const data = await getEmployers();
        setEmployes(data);
      } catch (error) {
        console.error("Erreur chargement employés:", error);
      }
    }
    fetchEmployes();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Ajouter ou modifier un employé
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Modification
        const updated = await updateEmployer(editingId, formData);
        setEmployes(employes.map(emp => (emp.id === editingId ? updated : emp)));
        setEditingId(null);
      } else {
        // Ajout
        const newEmploye = await addEmployer(formData);
        setEmployes([...employes, newEmploye]);
      }
      setFormData({ nom: "", prenom: "", email: "", poste: "" });
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
      alert("Erreur, réessaie plus tard.");
    }
  };

  // Préparer le formulaire pour modification
  const handleEdit = (emp) => {
    setEditingId(emp.id);
    setFormData({ nom: emp.nom, prenom: emp.prenom, email: emp.email, poste: emp.poste });
  };

  // Supprimer un employé
  const handleDelete = async (id) => {
    if (!confirm("Voulez-vous vraiment supprimer cet employé ?")) return;
    try {
      await deleteEmployer(id);
      setEmployes(employes.filter(emp => emp.id !== id));
    } catch (error) {
      console.error("Erreur suppression:", error);
      alert("Impossible de supprimer, réessaie plus tard.");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Liste des employés</h1>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-2 gap-4">
        <input type="text" name="nom" placeholder="Nom" value={formData.nom} onChange={handleChange} className="p-2 border rounded" required />
        <input type="text" name="prenom" placeholder="Prénom" value={formData.prenom} onChange={handleChange} className="p-2 border rounded" required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="p-2 border rounded" required />
        <input type="text" name="poste" placeholder="Poste" value={formData.poste} onChange={handleChange} className="p-2 border rounded" required />
        <button type="submit" className="col-span-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          {editingId ? "Modifier l’employé" : "Ajouter l’employé"}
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
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employes.map((emp) => (
            <tr key={emp.id}>
              <td className="p-2 border">{emp.nom}</td>
              <td className="p-2 border">{emp.prenom}</td>
              <td className="p-2 border">{emp.email}</td>
              <td className="p-2 border">{emp.poste}</td>
              <td className="p-2 border space-x-2">
                <button onClick={() => handleEdit(emp)} className="bg-yellow-400 px-2 rounded hover:bg-yellow-500">Modifier</button>
                <button onClick={() => handleDelete(emp.id)} className="bg-red-600 text-white px-2 rounded hover:bg-red-700">Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
