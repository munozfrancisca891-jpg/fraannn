
const btnValidar = document.getElementById("btnValidar")
const contenedorErrores = document.getElementById("errores")

btnValidar.addEventListener("click", () => {

contenedorErrores.innerHTML ="";

const nombre = document.getElementById("nombre del pasajero").value.trim();
const destino = document.getElementById("destino").value.trim();
const fechaDeViaje = document.getElementById("fechaDeViaje").value.trim();
const CantidadDePasajeros = document.getElementById("cantidadDePasajero").value.trim();
const tipoDeHospedaje = document.getElementById("TipoDeHospedaje").value.trim();

let errores = [];

if (nombre ==="") {
    errores.push("ingresar nombre del pasajero");
}else if (nombre.test(nombre)){
    errores.push("el nombre debe contener minimo 3 carasteres y maximo 10")
}
if (destino ==="") {
    errores.push("debes ingresar un destino");
}
if (fechaDeViaje ==="") {
    errores.push("ingresar una fechaDeViaje");
}
if (CantidadDePasajeros ==="") {
    errores.push("la cantidadDePasajeros debe ser entre 1 y 8");
}else if (parseFloat(cantidad) < 1 || parseFloat(cantidad) > 8) {
    errores.push("la cantidadDePasajeros debe ser entre 1 y 10")
}
if (tipoDeHospedaje ==="") {
    errores.push("debes elegir un tipoDeHospedaje");
}

if (errores-length > 0 ) {
    contenedorErrores.innerHTML = `
         <ul>
         ${errores.map(error => `<li>${error} </li>`).join("")}
         </ul>
    
    `;
}

localStorage.setItem(
    "pasajero",
     JSON.stringify(pasajero)

);






});