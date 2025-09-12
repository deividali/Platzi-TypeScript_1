var nombres = ["Diana", "David", "Mateo", "Lulu"];
console.log("Nombres: ", nombres);
var edades = [38, 31, 15, 10];
console.log("Edades: ", edades);
var mixto = ["Comida", true, 15];
console.log("Mixto: ", mixto);
var personas = [
    { nombre: "David", edad: 31, esDesarrollador: true },
    { nombre: "Diana", edad: 30, esDesarrollador: true },
    { nombre: "Alejo", edad: 32, esDesarrollador: false }
];
console.log("Personas: ", personas);
// Para añadir datos a la lista
personas.push({ nombre: "Carlos", edad: 40, esDesarrollador: false });
console.log("Personas mas nueva: ", personas);
// Tupla
var personasT = ["Tupla", 1, true];
// La diferencua entre Tupla y Arreglo, es que una tupla no puede ser modificada
// en tiempo de ejecucion
console.log(personasT);
// Una forma de crear una tupla y poder modificarla en tiempo de ejecucion
// es haciendo lo siguiente: Se crea un array de tuplas
// Se define primero el tipo de datos que va a contener la tupla y se deja vacia
// Luego hago un push para agregar cada elemento a ese arreglo
// Luego de tener el arreglo de tuplas creada con los nuevos elementos, hago una iteracion con foreach
var nuevaTupla = []; // Esto es un array de tuplas
nuevaTupla.push(["David", 31, true]);
nuevaTupla.push(["Carlos", 21, false]);
nuevaTupla.push(["Leo", 32, true]);
nuevaTupla.forEach(function (tupla) {
    console.log(tupla);
    // por cada iteracion del array, obtengo los datos de las duplas
    var nombre = tupla[0];
    var edad = tupla[1];
    var esProgramador = tupla[2];
    // muestro en pantalla los valores del array almacenados
    console.log("nombre: ", nombre);
    console.log("edad: ", edad);
    console.log("Es desarrollador: ", esProgramador);
});
// tupla
// let tupla:[string,number,boolean] = ["string",2,false]
// Array
// let array:string[] = ["String1","string2","string3"]
// Enumeradores
var mesesDelAnio;
(function (mesesDelAnio) {
    mesesDelAnio[mesesDelAnio["enero"] = 0] = "enero";
    mesesDelAnio[mesesDelAnio["febrero"] = 1] = "febrero";
    mesesDelAnio[mesesDelAnio["marzo"] = 2] = "marzo";
    mesesDelAnio[mesesDelAnio["abril"] = 3] = "abril";
    mesesDelAnio[mesesDelAnio["mayo"] = 4] = "mayo";
    mesesDelAnio[mesesDelAnio["junio"] = 5] = "junio";
    mesesDelAnio[mesesDelAnio["julio"] = 6] = "julio";
    mesesDelAnio[mesesDelAnio["agosto"] = 7] = "agosto";
    mesesDelAnio[mesesDelAnio["septiembre"] = 8] = "septiembre";
    mesesDelAnio[mesesDelAnio["noviembre"] = 9] = "noviembre";
    mesesDelAnio[mesesDelAnio["diciembre"] = 10] = "diciembre";
})(mesesDelAnio || (mesesDelAnio = {}));
var mes = mesesDelAnio.diciembre;
console.log(mes);
console.log(mesesDelAnio[mes]);
