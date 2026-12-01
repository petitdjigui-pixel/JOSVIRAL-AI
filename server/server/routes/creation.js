const express = require("express");
const router = express.Router();

// Catalogue des créations disponibles
const creationTypes = {
  film: "Création de films",
  serie: "Création de séries",
  video: "Création de vidéos courtes",
  musique: "Création de chansons et musiques",
  clip: "Création de clips musicaux"
};

// Vérifier les types de création disponibles
router.get("/types", (req, res) => {
  res.json({
    success: true,
    creations: creationTypes
  });
});

// Recevoir une demande de création
router.post("/generate", (req, res) => {
  const { type, prompt, language, duration } = req.body;

  if (!type || !creationTypes[type]) {
    return res.status(400).json({
      success: false,
      message: "Type de création invalide."
    });
  }

  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({
      success: false,
      message: "Décris ce que tu souhaites créer."
    });
  }

  res.status(202).json({
    success: true,
    status: "pending",
    message: "Ta demande a été reçue. Le moteur IA sera connecté prochainement.",
    request: {
      type,
      prompt: prompt.trim(),
      language: language || "fr",
      duration: duration || null
    }
  });
});

module.exports = router;
