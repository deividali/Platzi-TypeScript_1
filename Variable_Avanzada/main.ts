// Variable de tipo any
let variableAny: any;
variableAny="hola";

console.log("La longitud de la variable any es ", variableAny.length);

// Variable Unknown
let variableUnknown: unknown;
variableUnknown="hola";

// La diferencia entre any y unknown, es que unknown me obliga a validar el tipo de dato que se
// está recibiendo. Puede ser de forma externa como una API
if(typeof variableUnknown==="string"){
    console.log("Es una variable de tipo string");
}
else{
    console.log("No es una variable de tipo string");
}

// Funcion con never

function lanzaError(message:string): never{
    throw new Error(message);
}
//lanzaError("Ha sucedido un error en la ejecucion");

// Funcion con void

function sinRetornar(message: string): void{
    console.log(message);
}

sinRetornar("Este es un mensaje de consola, desde una funcion void");