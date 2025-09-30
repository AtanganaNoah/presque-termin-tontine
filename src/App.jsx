

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Inscription from "./Pages/Inscription";
import Connexion from "./Pages/Connexion";
import ForgetPassword from "./Pages/ForgetPassword";
import Accueil from "./Pages/Accueil"
import AccueilPrésident from "./Pages/AccueilPrésident";
import AccueilTrésorier from "../AccueilTrésorier";
import AccueilAdmin from "../AccueilAdmin";




function App() {

  return (
  
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/inscription" />} />
        <Route path="/inscription" element={<Inscription/>} />
         <Route path="/accueil_tréso" element={<AccueilTrésorier/>} />
          <Route path="/accueil_ad" element={<AccueilAdmin/>} />
        <Route path="/connexion" element={<Connexion />} />
         <Route path="/inscription" element={<Inscription/>} />
        <Route path="/forgetpassword" element={<ForgetPassword/>} />
         <Route path="/connexion/accueil" element={<Accueil/>} />
         <Route path="/accueil_prési" element={<AccueilPrésident/>} />
      </Routes>
    </BrowserRouter>
    
  );
}

export default App;
