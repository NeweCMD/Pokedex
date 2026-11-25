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

console.log("test1")
getData().then( afficher_nom => console.log(result[0]["nom"]))

