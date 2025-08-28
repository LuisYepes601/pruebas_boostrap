
const all_btn = document.querySelectorAll(".btn-editar");


all_btn.forEach(element => {
    element.addEventListener("click", (e) => {

        inp = e.target.closest(".inp");

        console.log(inp);

    })
});



let edad = 20;
let nombre = "Luis";
let resultado = edad + nómbre; //  operación con tipos incompatibles
console.log(resultado);