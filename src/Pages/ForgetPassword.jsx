import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp, FaGoogle } from "react-icons/fa";

function ForgetPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Vérification des contraintes
    if (!email || !newPassword) {
      // Ne rien faire si les champs ne sont pas remplis
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      // Ne rien faire si l'email est invalide
      return;
    }

    // Ici, vous pouvez ajouter la logique de réinitialisation du mot de passe

    // Redirection vers la page de connexion
    navigate("/connexion");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-400 via-green-400 to-blue-600">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-2xl w-96"
      >
        <h2 className="text-3xl font-extrabold mb-6 text-center text-gray-800 tracking-wide">
          Mot de passe oublié
        </h2>
        <p className="mb-4 text-center text-gray-600">
          Entrez votre nouvel email et mot de passe.
        </p>

        <div className="relative mb-3">
          <Lock className="w-5 h-5 text-blue-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            placeholder="Votre Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>
        
        <div className="relative mb-3">
          <Lock className="w-5 h-5 text-blue-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="password"
            placeholder="Nouveau Mot de passe"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>

        <button onClick={handleSubmit}
          type="type"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 shadow-md transition transform hover:-translate-y-1"
        >
          Valider
        </button>
        
        <div className="mt-4 text-center">
          <span className="text-gray-600">Vous vous souvenez de votre mot de passe ? </span>
          <a href="/connexion" className="text-blue-600 font-semibold hover:underline">
            Connexion
          </a>
        </div>
        
        <div className="flex justify-center mt-6 space-x-4">
          <a href="#" className="text-blue-600 hover:text-blue-700">
            <FaGoogle className="w-6 h-6" />
          </a>
          <a href="#" className="text-blue-600 hover:text-blue-700">
            <FaFacebook className="w-6 h-6" />
          </a>
          <a href="#" className="text-blue-600 hover:text-blue-700">
            <FaInstagram className="w-6 h-6" />
          </a>
          <a href="#" className="text-blue-600 hover:text-blue-700">
            <FaWhatsapp className="w-6 h-6" />
          </a>
          <a href="#" className="text-blue-600 hover:text-blue-700">
            <FaTwitter className="w-6 h-6" />
          </a>
        </div>
      </form>
    </div>
  );
}

export default ForgetPassword;