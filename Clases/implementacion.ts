import { Persona } from "./clases";

// Este es un objeto, que es la instancia de una clase
let persona = new Persona("David", 31, false);

// Aca se hace uso del metodo "saludar" del objeto persona
console.log(persona.saludar());
console.log(persona.despedir());