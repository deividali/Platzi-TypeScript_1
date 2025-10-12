"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var empleado_js_1 = require("./empleado.js");
var empleado = new empleado_js_1.Empleado("David", 32, true, "Desarrollador Junior");
console.log(empleado.saludar());
console.log(empleado.obtenerInfo());
console.log("Nombre: ", empleado.nombre);
