const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("Backend funcionando");
});

app.get("/api/message", (req, res) => {
  res.json({
    mensaje: "Hello world desde el backend"
  });
});

app.listen(3000, () => {
  console.log("Servidor ejecutándose en puerto 3000");
});