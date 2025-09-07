// Variable de tipo any
var variableAny;
variableAny = "hola";
console.log("La longitud de la variable any es ", variableAny.length);
// Variable Unknown
var variableUnknown;
variableUnknown = "hola";
// La diferencia entre any y unknown, es que unknown me obliga a validar el tipo de dato que se
// está recibiendo. Puede ser de forma externa como una API
if (typeof variableUnknown === "string") {
    console.log("Es una variable de tipo string");
}
else {
    console.log("No es una variable de tipo string");
}
// Funcion con never
function lanzaError(message) {
    throw new Error(message);
}
//lanzaError("Ha sucedido un error en la ejecucion");
// Funcion con void
function sinRetornar(message) {
    console.log(message);
}
sinRetornar("Este es un mensaje de consola, desde una funcion void");
