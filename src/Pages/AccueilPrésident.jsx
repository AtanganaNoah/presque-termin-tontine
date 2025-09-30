import React, { useState } from "react";
import {
  Bell,
  DollarSign,
  Users,
  AlertCircle,
  FileText,
  UserPlus,
  UserMinus,
  Edit,
  Eye,
  FolderPlus,
  Lock,
  Unlock,
  CheckCircle,
  XCircle,
} from "lucide-react";

function AccueilPresident() {
  const [activeForm, setActiveForm] = useState(null);
  const [contributions, setContributions] = useState([]);
  const [historiqueContributions, setHistoriqueContributions] = useState([]);
  const [members, setMembers] = useState([]);
  const [activeMemberForm, setActiveMemberForm] = useState(null);
  const [memberToModify, setMemberToModify] = useState(null);
  const [selectedMember, setSelectedMember] = useState("");

  // ✅ Gestion groupes tontine
  const [groups, setGroups] = useState([]);
  const [activeGroupForm, setActiveGroupForm] = useState(null);
  const [groupToModify, setGroupToModify] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState("");

  // ✅ Gestion demandes
  const [requests, setRequests] = useState([
    { id: 1, name: "Demande adhésion - Jean", status: "en attente" },
  ]);
  const [activeRequestForm, setActiveRequestForm] = useState(null);

  // ✅ Ajouter une contribution
  const handleContributionSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const montant = formData.get("montant");
    const unite = formData.get("unite");
    const modePaiement = formData.get("modePaiement");
    const date = formData.get("date");

    const nouvelleContribution = { montant, unite, modePaiement, date };
    setContributions([...contributions, nouvelleContribution]);
    setHistoriqueContributions([...historiqueContributions, nouvelleContribution]);
    setActiveForm(null);
  };

  // ✅ Ajouter / Modifier un membre
  const handleMemberSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const memberName = formData.get("name");
    if (activeMemberForm === "ajouter") {
      setMembers([...members, { name: memberName }]);
      setActiveMemberForm("consulter");
    } else if (activeMemberForm === "modifier" && memberToModify !== null) {
      const updated = [...members];
      updated[memberToModify] = { name: memberName };
      setMembers(updated);
      setMemberToModify(null);
      setActiveMemberForm("consulter");
    }
  };

  const handleRemoveMember = (index) => {
    setMembers(members.filter((_, i) => i !== index));
  };

  // ✅ Ajouter / Modifier un groupe
  const handleGroupSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const groupName = formData.get("name");
    if (activeGroupForm === "ajouter") {
      setGroups([...groups, { name: groupName, status: "actif" }]);
      setActiveGroupForm("consulter");
    } else if (activeGroupForm === "modifier" && groupToModify !== null) {
      const updated = [...groups];
      updated[groupToModify].name = groupName;
      setGroups(updated);
      setGroupToModify(null);
      setActiveGroupForm("consulter");
    }
  };

  const handleSuspendGroup = (index) => {
    const updated = [...groups];
    updated[index].status = "suspendu";
    setGroups(updated);
  };

  const handleUnblockGroup = (index) => {
    const updated = [...groups];
    updated[index].status = "actif";
    setGroups(updated);
  };

  // ✅ Valider / Refuser demande
  const handleValidateRequest = (index) => {
    const updated = [...requests];
    updated[index].status = "validée";
    setRequests(updated);
  };

  const handleRefuseRequest = (index) => {
    const updated = [...requests];
    updated[index].status = "refusée";
    setRequests(updated);
  };

  return (
    <div className="flex bg-gray-100">
      {/* ✅ Menu latéral */}
      <div className="w-1/4 bg-gradient-to-r from-blue-500 to-green-500 shadow-md h-screen p-4">
        <h2 className="text-2xl font-bold mb-4 text-center text-white">
          Tontine Sure
        </h2>
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => setActiveForm("contribution")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg"
            >
              <DollarSign className="mr-2" /> Effectuer Contribution
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("tirageOrganiser")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg"
            >
              <Users className="mr-2" /> Organiser Tirage
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("tirageParticiper")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg"
            >
              <Users className="mr-2" /> Participer Tirage
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("anomalie")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg"
            >
              <AlertCircle className="mr-2" /> Signaler Anomalie
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("superviser")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg"
            >
              <FileText className="mr-2" /> Superviser Contributions
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("membre")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg"
            >
              <Users className="mr-2" /> Membres
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("groupe")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg"
            >
              <FolderPlus className="mr-2" /> Groupe Tontine
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("demande")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg"
            >
              <FileText className="mr-2" /> Demande
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("historiqueContributions")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg"
            >
              <DollarSign className="mr-2" /> Historique Contributions
            </button>
          </li>

          {/* ✅ Nouveau bouton Demander Retrait */}
          <li>
            <button
              onClick={() => setActiveForm("demandeRetrait")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg"
            >
              <DollarSign className="mr-2" /> Demander Retrait
            </button>
          </li>

          <li>
            <button
              onClick={() => setActiveForm("rapport")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg"
            >
              <FileText className="mr-2" /> Générer Rapport
            </button>
          </li>
        </ul>
      </div>

      {/* ✅ Zone principale */}
      <div className="flex-1 p-8">
        {/* ✅ Contribution */}
        {activeForm === "contribution" && (
          <div>
            <h2 className="text-xl font-bold mb-4">Effectuer une Contribution</h2>
            <form onSubmit={handleContributionSubmit}>
              <div className="flex space-x-2 mb-2">
                <input
                  name="montant"
                  type="number"
                  placeholder="Montant"
                  className="w-2/3 border rounded-lg p-3"
                  required
                />
                <select
                  name="unite"
                  className="w-1/3 border rounded-lg p-3"
                  required
                >
                  <option value="">-- Unité --</option>
                  <option value="FCFA">FCFA (₣)</option>
                  <option value="Euro">Euro (€)</option>
                  <option value="Dollar">Dollar ($)</option>
                  <option value="Livre">Livre Sterling (£)</option>
                </select>
              </div>
              <select
                name="modePaiement"
                className="w-full border rounded-lg p-3 mb-2"
                required
              >
                <option value="">-- Mode de paiement --</option>
                <option value="Mobile Money">Mobile Money</option>
                <option value="Carte Bancaire">Carte Bancaire</option>
                <option value="Espèces">Espèces</option>
              </select>
              <input
                name="date"
                type="date"
                className="w-full border rounded-lg p-3 mb-2"
                required
              />
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
                Valider
              </button>
            </form>
          </div>
        )}

        {/* ✅ Nouveau formulaire Demander Retrait */}
        {activeForm === "demandeRetrait" && (
          <div>
            <h2 className="text-xl font-bold mb-4">Demander un Retrait</h2>
            <form onSubmit={(e) => { e.preventDefault(); alert("Demande de retrait envoyée !"); }}>
              <div className="flex space-x-2 mb-2">
                <input
                  name="montantRetrait"
                  type="number"
                  placeholder="Montant à retirer"
                  className="w-2/3 border rounded-lg p-3"
                  required
                />
                <select
                  name="uniteRetrait"
                  className="w-1/3 border rounded-lg p-3"
                  required
                >
                  <option value="">-- Unité --</option>
                  <option value="FCFA">FCFA (₣)</option>
                  <option value="Euro">Euro (€)</option>
                  <option value="Dollar">Dollar ($)</option>
                  <option value="Livre">Livre Sterling (£)</option>
                </select>
              </div>
              <input
                name="beneficiaire"
                type="text"
                placeholder="Numéro du bénéficiaire"
                className="w-full border rounded-lg p-3 mb-2"
                required
              />
              <button className="bg-yellow-600 text-white px-4 py-2 rounded-lg">
                Envoyer la Demande
              </button>
            </form>
          </div>
        )}

        {/* ✅ Historique Contributions */}
        {activeForm === "historiqueContributions" && (
          <div>
            <h2 className="text-xl font-bold mb-4">Historique des Contributions</h2>
            {historiqueContributions.length === 0 ? (
              <p>Aucune contribution effectuée.</p>
            ) : (
              <ul>
                {historiqueContributions.map((c, i) => (
                  <li key={i} className="flex justify-between border-b p-2">
                    <span>{c.montant} {c.unite} - {c.modePaiement} - {c.date}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* ✅ Organiser Tirage */}
        {activeForm === "tirageOrganiser" && (
          <div>
            <h2 className="text-xl font-bold mb-4">Organiser un Tirage</h2>
            <form onSubmit={(e) => { e.preventDefault(); alert("Tirage organisé !"); }}>
              <input
                name="dateTirage"
                type="date"
                className="w-full border rounded-lg p-3 mb-2"
                required
              />
              <input
                name="lieu"
                placeholder="Lieu du tirage"
                className="w-full border rounded-lg p-3 mb-2"
                required
              />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                Organiser
              </button>
            </form>
          </div>
        )}

        {/* ✅ Participer Tirage */}
        {activeForm === "tirageParticiper" && (
          <div>
            <h2 className="text-xl font-bold mb-4">Participer au Tirage</h2>
            <form onSubmit={(e) => { e.preventDefault(); alert("Participation enregistrée !"); }}>
              <select
                name="tirage"
                className="w-full border rounded-lg p-3 mb-2"
                required
              >
                <option value="">-- Choisissez un tirage --</option>
                <option value="Tirage 1">Tirage 1</option>
                <option value="Tirage 2">Tirage 2</option>
              </select>
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
                Participer
              </button>
            </form>
          </div>
        )}

        {/* ✅ Signaler Anomalie */}
        {activeForm === "anomalie" && (
          <div>
            <h2 className="text-xl font-bold mb-4">Signaler une Anomalie</h2>
            <form onSubmit={(e) => { e.preventDefault(); alert("Anomalie signalée !"); }}>
              <input
                name="titre"
                placeholder="Titre de l'anomalie"
                className="w-full border rounded-lg p-3 mb-2"
                required
              />
              <textarea
                name="description"
                placeholder="Description de l'anomalie"
                className="w-full border rounded-lg p-3 mb-2"
                rows={4}
                required
              />
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg">
                Signaler
              </button>
            </form>
          </div>
        )}

        {/* ✅ Membres */}
        {activeForm === "membre" && (
          <div>
            <h2 className="text-xl font-bold mb-4">Gestion des Membres</h2>
            <div className="flex space-x-4 mb-4">
              <button onClick={() => setActiveMemberForm("ajouter")} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center"><UserPlus className="mr-2" /> Ajouter</button>
              <button onClick={() => setActiveMemberForm("modifier")} className="bg-yellow-600 text-white px-4 py-2 rounded-lg flex items-center"><Edit className="mr-2" /> Modifier</button>
              <button onClick={() => setActiveMemberForm("consulter")} className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center"><Eye className="mr-2" /> Consulter</button>
              <button onClick={() => setActiveMemberForm("retirer")} className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center"><UserMinus className="mr-2" /> Retirer</button>
            </div>
            {activeMemberForm === "ajouter" && (
              <form onSubmit={handleMemberSubmit}>
                <input name="name" placeholder="Nom du membre" className="w-full border rounded-lg p-3" required />
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg">Ajouter</button>
              </form>
            )}
            {activeMemberForm === "modifier" && (
              <form onSubmit={handleMemberSubmit}>
                <select onChange={(e) => { setSelectedMember(e.target.value); setMemberToModify(parseInt(e.target.value)); }} className="w-full border rounded-lg p-3" required>
                  <option value="">-- Choisissez un membre --</option>
                  {members.map((m, i) => (<option key={i} value={i}>{m.name}</option>))}
                </select>
                <input name="name" placeholder="Nouveau nom" className="w-full border rounded-lg p-3" required />
                <button className="bg-yellow-600 text-white px-4 py-2 rounded-lg">Modifier</button>
              </form>
            )}
            {activeMemberForm === "consulter" && (
              <ul>{members.map((m, i) => (<li key={i} className="flex justify-between"><span>{m.name}</span><button onClick={() => handleRemoveMember(i)} className="text-red-600">Retirer</button></li>))}</ul>
            )}
          </div>
        )}

        {/* ✅ Groupes Tontine */}
        {activeForm === "groupe" && (
          <div>
            <h2 className="text-xl font-bold mb-4">Gestion des Groupes</h2>
            <div className="flex space-x-4 mb-4">
              <button onClick={() => setActiveGroupForm("ajouter")} className="bg-blue-600 text-white px-4 py-2 rounded-lg">Ajouter</button>
              <button onClick={() => setActiveGroupForm("modifier")} className="bg-yellow-600 text-white px-4 py-2 rounded-lg">Modifier</button>
              <button onClick={() => setActiveGroupForm("consulter")} className="bg-green-600 text-white px-4 py-2 rounded-lg">Consulter</button>
              <button onClick={() => setActiveGroupForm("suspendre")} className="bg-red-600 text-white px-4 py-2 rounded-lg">Suspendre</button>
            </div>
            {activeGroupForm === "ajouter" && (
              <form onSubmit={handleGroupSubmit}>
                <input name="name" placeholder="Nom du groupe" className="w-full border rounded-lg p-3" required />
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg">Ajouter</button>
              </form>
            )}
            {activeGroupForm === "modifier" && (
              <form onSubmit={handleGroupSubmit}>
                <select onChange={(e) => { setSelectedGroup(e.target.value); setGroupToModify(parseInt(e.target.value)); }} className="w-full border rounded-lg p-3" required>
                  <option value="">-- Choisissez un groupe --</option>
                  {groups.map((g, i) => (<option key={i} value={i}>{g.name}</option>))}
                </select>
                <input name="name" placeholder="Nouveau nom" className="w-full border rounded-lg p-3" required />
                <button className="bg-yellow-600 text-white px-4 py-2 rounded-lg">Modifier</button>
              </form>
            )}
            {activeGroupForm === "consulter" && (
              <ul>{groups.map((g, i) => (<li key={i} className="flex justify-between"><span>{g.name} ({g.status})</span></li>))}</ul>
            )}
            {activeGroupForm === "suspendre" && (
              <ul>
                {groups.map((g, i) => (
                  <li key={i} className="flex justify-between">
                    <span>{g.name} ({g.status})</span>
                    {g.status === "actif" ? (
                      <button onClick={() => handleSuspendGroup(i)} className="text-red-600">Suspendre</button>
                    ) : (
                      <button onClick={() => handleUnblockGroup(i)} className="text-green-600">Débloquer</button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* ✅ Demandes */}
        {activeForm === "demande" && (
          <div>
            <h2 className="text-xl font-bold mb-4">Gestion des Demandes</h2>
            <ul>
              {requests.map((r, i) => (
                <li key={i} className="flex justify-between border-b p-2">
                  <span>{r.name} - {r.status}</span>
                  <div className="space-x-2">
                    {r.status === "en attente" && (
                      <>
                        <button onClick={() => handleValidateRequest(i)} className="text-green-600">Valider</button>
                        <button onClick={() => handleRefuseRequest(i)} className="text-red-600">Refuser</button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default AccueilPresident;
