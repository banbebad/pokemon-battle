const form = document.getElementById("pokemonForm")
const messageBox = document.getElementById("messageBox")
const battleLog = document.getElementById("battle-log")
const firstPokemon = document.getElementById("pokemon1")
const secondPokemon = document.getElementById("pokemon2")
const counter = document.getElementById("count")
const clearAll = document.getElementById("clear-all")


function showMessage(message) {
    messageBox.textContent = message;
}

function resetInput() {
    firstPokemon.value = "";
    secondPokemon.value = "";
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
        resetInput();
        battle(poke1,poke2)
    }

});


async function fetchData(pokemon) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
    if (!response.ok) {
        throw new Error(`"${pokemon}" not found.`);
      }
    return response.json();
}


async function battle(poke1, poke2) {
    try {
        const p1 = await fetchData(poke1);
        const p2 = await fetchData(poke2);
        logBattle(p1, p2)
        showMessage('')
    } catch (error) {
        if (error.message.endsWith("not found.")) {
            showMessage(error.message);
        } else {
            showMessage("PokeAPI couldn't be reached")
        }
    }
    
}

function logBattle(poke1, poke2) {
    const battle = document.createElement("div");
    battle.className = "battle";
    const result = document.createElement("h1")

    const p1_stats = totalStats(poke1);
    const p2_stats = totalStats(poke2);
    let win1 = false
    let win2 = false
    
    if (p1_stats === p2_stats) {
        result.textContent = "It's a tie!"
    } else if (p1_stats > p2_stats) {
        result.textContent = `${poke1.name} wins!`
        win1 = true
    } else {
        result.textContent = `${poke2.name} wins!`
        win2 = true
    }    
    
    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.type = "button"
    remove.id = "remove"
    battle.appendChild(result)
    battle.appendChild(displayPokemon(poke1, win1))
    battle.appendChild(displayPokemon(poke2, win2))
    battle.appendChild(remove);
    battleLog.appendChild(battle);
    countBattles();

}

function totalStats(pokemon) {
    let total = 0;
    for (const val of pokemon.stats) {
        total += val.base_stat;
    }
    return total;
}
function displayPokemon(pokemon, win) {
   const display = document.createElement("div");
   display.className = "pokemon-display";
   
   const image = document.createElement("img");
   image.setAttribute("src", pokemon.sprites.front_default);
   image.setAttribute("alt", pokemon.name);
   const name = document.createElement("h3")
   if (win) {
    name.style.color = "green"
   }

   const stats = document.createElement("p")
   name.textContent = pokemon.name;

   const types = document.createElement("p")
   types.textContent = `Type: ${getTypes(pokemon)}`
   stats.textContent = `Total stats: ${totalStats(pokemon)}`
   display.appendChild(image);
   display.appendChild(name);
   display.appendChild(types);
   display.appendChild(stats);

   return display;    
    
}

function getTypes(pokemon) {
    return pokemon.types.map((poke) => poke.type.name).join(", ")

}

function countBattles() {
    const count = document.querySelectorAll(".battle").length
    counter.textContent = `${count} Battles`
    
}

battleLog.addEventListener('click', (event) => {
    const button = event.target.closest("#remove");
    if (button) {
        button.closest('.battle').remove();
    countBattles();
    }
});

clearAll.addEventListener('click', () => {
    document.querySelectorAll('.battle').forEach((e) => e.remove());
    countBattles();
    showMessage("")
    resetInput();
});