let result = null;

async function getData() {
  const fichier = "pokemon.json";
  try {
    const response = await fetch(fichier);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    result = await response.json();
    console.log(result);
  } catch (error) {
    console.error(error.message);
  }
}

function settypesPokemon(pokemon){
  if (pokemon["type_2"] != null){
    document.getElementById("types").textContent = "types du pokémon : "+ pokemon["type_1"] + ", " + pokemon["type_2"];
  }
  else {
    document.getElementById("types").textContent = "types du pokémon : "+ pokemon["type_1"];
  }
}

function setspritesPokemon(pokemon){
  document.getElementById("sprite_avant").textContent = pokemon["sprite_avant"];

}

function settaillepoidsPokemon(pokemon){
  document.getElementById("taille").textContent = "taille : "+pokemon["taille"] + " m";
  document.getElementById("poids").textContent = "taille : "+pokemon["poids"] + " kg";

}

function afficherPokemon(nompokemon){
  const pokemon = result.find((i) => i["nom"] === nompokemon)
  document.getElementById("nom").textContent = pokemon["nom"];
  settypesPokemon(pokemon);
  setspritesPokemon(pokemon);
  settaillepoidsPokemon(pokemon);
}

console.log("test1")
getData().then(() => afficherPokemon("zorua"))

