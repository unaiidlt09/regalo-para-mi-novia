const botonSorpresa = document.getElementById("botonSorpresa");
const mensajeSorpresa = document.getElementById("mensajeSorpresa");

botonSorpresa.addEventListener("click", function() {
    mensajeSorpresa.classList.toggle("visible");
});