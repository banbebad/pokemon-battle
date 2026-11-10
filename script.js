const form = document.getElementById("pokemonForm")
const messageBox = document.getElementById("messageBox")

form.addEventListener('submit',(event)=> {
    event.preventDefault();

    const firstPokemon = document.getElementById("pokemon1").value.trim().toLowerCase();
    const secondPokemon = document.getElementById("pokemon2").value.trim().toLowerCase();

    if (firstPokemon.length === 0) {
        showMessage('Must give a name for First Pokemon');
        return;
    }
    if (secondPokemon.length === 0) {
        showMessage('Must give a name for Second Pokemon');
        return;
    }

    if (firstPokemon === secondPokemon) {
        showMessage('Must choose two different pokemon!')
        return;
    }

})


function showMessage(message) {
    messageBox.textContent = message;
}

