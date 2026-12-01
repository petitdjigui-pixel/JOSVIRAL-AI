const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Importer les routes de création
const creationRoutes = require("./routes/creation");

// Autoriser notre application
app.use(cors({
  origin: [
    "https://petitdjigui-pixel.github.io",
    "http://localhost:3000"
  ]
}));

app.use(express.json({ limit: "2mb" }));

// Accueil du serveur
app.get("/", (req, res) => {
  res.json({
    name: "JOSVIRAL AI",
    message: "Le serveur central fonctionne !",
    version: "1.0.0",
    status: "online"
  });
});

// Vérification du serveur
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    service: "JOSVIRAL AI",
    status: "online"
  });
});

// Module de création IA
app.use("/api/creation", creationRoutes);

// Routes inconnues
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route introuvable."
  });
});

// Gestion des erreurs
app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(500).json({
    success: false,
    message: "Une erreur interne est survenue."
  });
});

// Démarrage
app.listen(PORT, "0.0.0.0", () => {
  console.log(`JOSVIRAL AI démarré sur le port ${PORT}`);
});
