import React, { useState } from "react";
import { User, Lock } from "lucide-react";
import { Link } from "react-router-dom"; 
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp, FaGoogle } from "react-icons/fa"; 
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react"; // Import de l'icône flèche


function Connexion() {
  const [nom, setNom] = useState("");
  const [motDePasse, setMotDePasse] = useState("");

  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Connexion avec :", { nom, motDePasse });
    navigate("./accueil");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-400 via-green-400 to-blue-600">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-3xl shadow-2xl w-96 transform transition-all duration-500 hover:scale-105 relative overflow-hidden"
      >
        <h2 className="text-4xl font-extrabold mb-8 text-center text-gray-800 tracking-wide">
          Connexion
        </h2>

        <div className="relative mb-4">
          <User className="w-6 h-6 text-blue-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
            className="w-full pl-12 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm"
          />
        </div>

        <div className="relative mb-6">
          <Lock className="w-6 h-6 text-blue-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="password"
            placeholder="Mot de passe"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            required
            className="w-full pl-12 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm"
          />
        </div>

        <button onClick={handleSubmit}
          type="type"
          className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 rounded-lg hover:bg-gradient-to-l from-blue-600 to-green-600 shadow-md transition transform hover:-translate-y-1"
        >
          Se connecter
        </button>

        <div className="mt-4 text-center">
          <Link to="/forgetpassword" className="text-blue-600 hover:underline">
            Mot de passe oublié?
          </Link>
        </div>

        <div className="mt-6 flex justify-center">
          <Link to="/inscription" className="flex items-center bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Connexion;