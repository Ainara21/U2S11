const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;
const apiUIRL = "https://rickandmortyapi.com/api/character";

app.use(cors());
app.use(express.json());

async function getAllCharacters() {
  const response = await axios.get(apiUIRL);
  return response.data.results;
}

async function getCharacterByName(name) {
  const response = await axios.get(apiUIRL, {
    params: { name }
  });

  const exactMatch = response.data.results.find(
    (character) => character.name.toLowerCase() === name.toLowerCase()
  );

  return exactMatch || null;
}

app.get("/", (req, res) => {
  res.json({
    message: "API de Rick and Morty activa",
    endpoints: ["/characters", "/characters/:name"]
  });
});

app.get("/characters", async (req, res) => {
  try {
    const characters = await getAllCharacters();
    res.json(characters);
  } catch (error) {
    res.status(500).json({
      message: "No se pudieron obtener los personajes"
    });
  }
});

app.get("/characters/:name", async (req, res) => {
  try {
    const character = await getCharacterByName(req.params.name);

    if (!character) {
      return res.status(404).json({
        message: "Personaje no encontrado"
      });
    }

    res.json(character);
  } catch (error) {
    if (error.response?.status === 404) {
      return res.status(404).json({
        message: "Personaje no encontrado"
      });
    }

    res.status(500).json({
      message: "No se pudo obtener el personaje"
    });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
}

module.exports = {
  app,
  getAllCharacters,
  getCharacterByName
};
