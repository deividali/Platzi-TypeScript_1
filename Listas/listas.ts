let nombres: string[] = ["Diana", "David","Mateo","Lulu"];
console.log("Nombres: ", nombres);

let edades: number[] = [38, 31,15,10];
console.log("Edades: ", edades);

let mixto: any[] = ["Comida", true,15];
console.log("Mixto: ", mixto);

interface persona {
    nombre: string;
    edad: number;
    esDesarrollador: boolean;
}

let personas: persona[] =[
    {nombre: "David", edad:31, esDesarrollador: true},
    {nombre: "Diana", edad:30, esDesarrollador: true},
    {nombre: "Alejo", edad:32, esDesarrollador: false}
];

console.log("Personas: ",personas);

// Para añadir datos a la lista
personas.push({nombre:"Carlos", edad:40, esDesarrollador:false})

console.log("Personas mas nueva: ",personas);

// Tupla
let personasT: [string, number, boolean] = ["Tupla", 1, true];
// La diferencua entre Tupla y Arreglo, es que una tupla no puede ser modificada
// en tiempo de ejecucion
console.log(personasT)

// Una forma de crear una tupla y poder modificarla en tiempo de ejecucion
// es haciendo lo siguiente: Se crea un array de tuplas
// Se define primero el tipo de datos que va a contener la tupla y se deja vacia
// Luego hago un push para agregar cada elemento a ese arreglo
// Luego de tener el arreglo de tuplas creada con los nuevos elementos, hago una iteracion con foreach

let nuevaTupla : [string, number, boolean][]=[]; // Esto es un array de tuplas

nuevaTupla.push(["David", 31,true]);
nuevaTupla.push(["Carlos",21,false]);
nuevaTupla.push(["Leo",32,true]);

nuevaTupla.forEach(tupla => {
    console.log(tupla)
    
    // por cada iteracion del array, obtengo los datos de las duplas
    let nombre:string = tupla[0];
    let edad:number = tupla[1];
    let esProgramador:boolean = tupla[2];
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

enum mesesDelAnio{
    enero,
    febrero,
    marzo,
    abril,
    mayo,
    junio,
    julio,
    agosto,
    septiembre,
    noviembre,
    diciembre
}

let mes:mesesDelAnio = mesesDelAnio.diciembre;
console.log(mes);
console.log(mesesDelAnio[mes]);