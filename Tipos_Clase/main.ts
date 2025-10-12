import {Empleado} from "./empleado.js";

let empleado = new Empleado("David", 32, true, "Desarrollador Junior");

console.log(empleado.saludar());
console.log(empleado.obtenerInfo());

console.log("Nombre: ", empleado.nombre);