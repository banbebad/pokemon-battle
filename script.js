const form = document.getElementById("pokemonForm")
const messageBox = document.getElementById("messageBox")
const battleLog = document.getElementById("battle-log")
const firstPokemon = document.getElementById("pokemon1")
const secondPokemon = document.getElementById("pokemon2")




function showMessage(message) {
    messageBox.textContent = message;
}

form.addEventListener('submit', (event)=> {
    event.preventDefault();
    
    const poke1 = firstPokemon.value.trim().toLowerCase();
    const poke2 = secondPokemon.value.trim().toLowerCase();
    
    if (poke1 === "") {
        showMessage('Must give a name for first Pokemon');
    } else if (poke2 === "") {
        showMessage('Must give a name for second Pokemon');
    }else if (poke1 === poke2) {
        showMessage('Must choose two different Pokemon!')
    } else {
        firstPokemon.value = "";
        secondPokemon.value = "";
        battle(poke1,poke2)
    }

});


async function fetchData(pokemon) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
    if (!response.ok) {
        throw new Error(`${pokemon} not found.`);
      }
    return response.json();
}


async function battle(poke1, poke2) {
    try {
        const p1 = await fetchData(poke1);
        const p2 = await fetchData(poke2);
        logBattle(p1, p2)

        showMessage("Battle added");
    } catch (error) {
        if (error.message.endsWith("not found.")) {
            showMessage(error.message);
        } else {
            showMessage("Error")
        }
    }
    
}

function logBattle(poke1, poke2) {
    const battle = document.createElement("div");
    battle.className = "battle"
    const result = document.createElement("h2");
    result.textContent = `${poke1.name} vs ${poke2.name}`

    const remove = document.createElement("button");
    remove.textContent = "Remove";
    battle.appendChild(result)
    battle.appendChild(remove);
    battleLog.appendChild(battle);
    battleLog.style.visibility = "visible";
}

function displayPokemon(poke1, poke2) {
    
}