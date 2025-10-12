"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var clases_1 = require("./clases");
// Este es un objeto, que es la instancia de una clase
var persona = new clases_1.Persona("David", 31, false);
// Aca se hace uso del metodo "saludar" del objeto persona
console.log(persona.saludar());
console.log(persona.despedir());
