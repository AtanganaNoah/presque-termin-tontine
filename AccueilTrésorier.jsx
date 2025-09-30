import React, { useState } from "react";
import { Bell, DollarSign, Users, Archive, AlertCircle } from "lucide-react"; // Importation des icônes nécessaires

function AccueilTrésorier() {
  const [activeForm, setActiveForm] = useState(null); // null | "contribution" | "anomalie" | "demandeRetrait" | "distribuerFonds" | "tirage"
  const [contributions, setContributions] = useState([]); // État pour stocker les contributions

  const handleContributionSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const montant = formData.get("montant");
    const unite = formData.get("unite"); // Nouvelle unité
    const modePaiement = formData.get("modePaiement");
    const date = formData.get("date");

    setContributions([...contributions, { montant, unite, modePaiement, date }]);
    setActiveForm(null); // Réinitialiser le formulaire après soumission
  };

  const handleRetraitSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const montantRetrait = formData.get("montantRetrait");
    const unite = formData.get("uniteRetrait");
    const beneficiaire = formData.get("beneficiaire");
    alert(`Demande de retrait envoyée : ${montantRetrait} ${unite} pour bénéficiaire ${beneficiaire}`);
    setActiveForm(null); // Fermer le formulaire après soumission
  };

  const handleDistribuerSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const montant = formData.get("montantDistribuer");
    const unite = formData.get("uniteDistribuer");
    const beneficiaire = formData.get("beneficiaireDistribuer");
    alert(`Fonds distribués : ${montant} ${unite} au bénéficiaire ${beneficiaire}`);
    setActiveForm(null);
  };

  const handleTirageSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const tirage = formData.get("tirage");
    const participant = formData.get("participant");
    alert(`Participation enregistrée pour ${participant} au ${tirage}`);
    setActiveForm(null);
  };

  return (
    <div className="flex bg-gray-100">
      {/* Menu latéral */}
      <div className="w-1/4 bg-gradient-to-r from-blue-500 to-green-500 shadow-md h-screen p-4">
        <h2 className="text-2xl font-bold mb-4 text-center text-white">Tontine Sure</h2>
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => setActiveForm("contribution")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition"
            >
              <DollarSign className="mr-2" />
              Effectuer Contribution
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("tirage")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition"
            >
              <Users className="mr-2" />
              Participer Tirages
            </button>
          </li>
          <li>
            <button className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition">
              <Archive className="mr-2" />
              Solde
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("anomalie")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition"
            >
              <AlertCircle className="mr-2" />
              Signaler Anomalie
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm(null)}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition"
            >
              <Archive className="mr-2" />
              Consulter Historique Contribution
            </button>
          </li>
          {/* Nouveaux boutons */}
          <li>
            <button
              onClick={() => setActiveForm("suiviTresorerie")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition"
            >
              <DollarSign className="mr-2" />
              Suivre Trésorerie
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("distribuerFonds")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition"
            >
              <DollarSign className="mr-2" />
              Distribuer Fonds
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("demandeRetrait")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition"
            >
              <DollarSign className="mr-2" />
              Demander Retrait
            </button>
          </li>
        </ul>
      </div>

      {/* Zone principale */}
      <div className="flex-1 p-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-blue-600">Bienvenue à Tontine Sure</h1>
          <div className="relative">
            <button className="text-gray-600 hover:text-gray-800">
              <Bell className="w-6 h-6" />
            </button>
            <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full text-xs px-2 py-1">
              3
            </span>
          </div>
        </div>

        <div className="bg-white shadow-md p-6 rounded-lg">
          {/* Formulaire contribution */}
          {activeForm === "contribution" && (
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4">Effectuer une Contribution</h2>
              <form className="space-y-4" onSubmit={handleContributionSubmit}>
                <div>
                  <label className="block font-semibold">Montant</label>
                  <input name="montant" type="number" placeholder="Entrez le montant" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="block font-semibold">Unité</label>
                  <select name="unite" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                    <option value="">-- Sélectionnez --</option>
                    <option value="FCFA">FCFA (CFA)</option>
                    <option value="EURO">Euro (€)</option>
                    <option value="USD">Dollar ($)</option>
                    <option value="GBP">Livre Sterling (£)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold">Mode de Paiement</label>
                  <select name="modePaiement" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                    <option value="">-- Sélectionnez --</option>
                    <option value="mobile">Mobile Money</option>
                    <option value="carte">Carte Bancaire</option>
                    <option value="cash">Espèces</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold">Date</label>
                  <input name="date" type="date" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">Valider Contribution</button>
              </form>
            </div>
          )}

          {/* Formulaire Tirage */}
          {activeForm === "tirage" && (
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4">Participer au Tirage</h2>
              <form className="space-y-4" onSubmit={handleTirageSubmit}>
                <div>
                  <label className="block font-semibold">Tirage</label>
                  <select name="tirage" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                    <option value="">-- Sélectionnez un tirage --</option>
                    <option value="Tirage 1">Tirage 1</option>
                    <option value="Tirage 2">Tirage 2</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold">Participant</label>
                  <input name="participant" type="text" placeholder="Nom ou numéro du participant" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">Participer</button>
              </form>
            </div>
          )}

          {/* Formulaire anomalie */}
          {activeForm === "anomalie" && (
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4">Signaler une Anomalie</h2>
              <form className="space-y-4">
                <div>
                  <label className="block font-semibold">Objet</label>
                  <input type="text" placeholder="Ex: problème de paiement" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="block font-semibold">Description</label>
                  <textarea placeholder="Décrivez le problème rencontré..." className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
                </div>
                <div>
                  <label className="block font-semibold">Pièce Jointe (optionnel)</label>
                  <input type="file" className="w-full" />
                </div>
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">Envoyer le Signalement</button>
              </form>
            </div>
          )}

          {/* Formulaire Demander Retrait */}
          {activeForm === "demandeRetrait" && (
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4">Demander un Retrait</h2>
              <form className="space-y-4" onSubmit={handleRetraitSubmit}>
                <div>
                  <label className="block font-semibold">Montant à retirer</label>
                  <input name="montantRetrait" type="number" placeholder="Entrez le montant" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="block font-semibold">Unité</label>
                  <select name="uniteRetrait" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                    <option value="">-- Sélectionnez --</option>
                    <option value="FCFA">FCFA (CFA)</option>
                    <option value="EURO">Euro (€)</option>
                    <option value="USD">Dollar ($)</option>
                    <option value="GBP">Livre Sterling (£)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold">Numéro du bénéficiaire</label>
                  <input name="beneficiaire" type="text" placeholder="Ex: 675123456" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <button className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition">Envoyer la Demande</button>
              </form>
            </div>
          )}

          {/* Formulaire Distribuer Fonds */}
          {activeForm === "distribuerFonds" && (
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4">Distribuer Fonds</h2>
              <form className="space-y-4" onSubmit={handleDistribuerSubmit}>
                <div>
                  <label className="block font-semibold">Montant à distribuer</label>
                  <input name="montantDistribuer" type="number" placeholder="Entrez le montant" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="block font-semibold">Unité</label>
                  <select name="uniteDistribuer" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                    <option value="">-- Sélectionnez --</option>
                    <option value="FCFA">FCFA (CFA)</option>
                    <option value="EURO">Euro (€)</option>
                    <option value="USD">Dollar ($)</option>
                    <option value="GBP">Livre Sterling (£)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold">Numéro du bénéficiaire</label>
                  <input name="beneficiaireDistribuer" type="text" placeholder="Ex: 675123456" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">Distribuer</button>
              </form>
            </div>
          )}

          {/* Historique des contributions */}
          {!activeForm && contributions.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-4">Historique des Contributions</h2>
              <ul className="space-y-2">
                {contributions.map((contribution, index) => (
                  <li key={index} className="bg-gray-200 p-4 rounded-lg">
                    <p><strong>Montant :</strong> {contribution.montant} {contribution.unite}</p>
                    <p><strong>Mode de Paiement :</strong> {contribution.modePaiement}</p>
                    <p><strong>Date :</strong> {contribution.date}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Affichage par défaut */}
          {!activeForm && contributions.length === 0 && (
            <div className="bg-gray-100 p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4">Votre Dashboard</h2>
              <p>
                C'est ici que vous pouvez gérer vos contributions et participer à la tontine.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AccueilTrésorier;
