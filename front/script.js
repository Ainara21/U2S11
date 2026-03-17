const form = document.getElementById("search-form");
const input = document.getElementById("character-input");
const message = document.getElementById("message");
const characterCard = document.getElementById("character-card");
const characterImage = document.getElementById("character-image");
const characterName = document.getElementById("character-name");
const characterStatus = document.getElementById("character-status");
const characterSpecies = document.getElementById("character-species");
const characterGender = document.getElementById("character-gender");
const characterOrigin = document.getElementById("character-origin");

function renderCharacter(character) {
  characterImage.src = character.image;
  characterImage.alt = character.name;
  characterName.textContent = character.name;
  characterStatus.textContent = character.status;
  characterSpecies.textContent = character.species;
  characterGender.textContent = character.gender;
  characterOrigin.textContent = character.origin.name;
  characterCard.classList.remove("hidden");
}

function resetCharacter() {
  characterCard.classList.add("hidden");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = input.value.trim();

  if (!name) {
    message.textContent = "Escribe un nombre antes de buscar.";
    resetCharacter();
    return;
  }

  message.textContent = "Buscando personaje...";
  resetCharacter();

  try {
    const response = await fetch(
      `http://localhost:3000/characters/${encodeURIComponent(name)}`
    );
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "No se encontró el personaje");
    }

    renderCharacter(data);
    message.textContent = "";
  } catch (error) {
    message.textContent = error.message;
    resetCharacter();
  }
});
