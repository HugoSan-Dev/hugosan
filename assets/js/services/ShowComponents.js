
const buttonNavegation = document.getElementById("main-button")

const listNavegation = document.getElementById("list-navegation")

function showMainNavegation(){
    if (!buttonNavegation) return console.warn("No exist element: Menú de navegación");
    if (!listNavegation) return console.warn("No exist element: Lista de navegación");

    buttonNavegation.addEventListener('click', ()=>{
        
        listNavegation.classList.toggle("show-navegation")
    })
}

export {showMainNavegation}