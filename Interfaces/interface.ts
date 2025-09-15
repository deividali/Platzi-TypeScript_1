interface Persona {
    nombre: string,
    edad: number,
    esDesarrollador: boolean
}

let persona: Persona ={
    nombre: "David",
    edad: 31,
    esDesarrollador: false
}

console.log("Persona: ", persona);

interface Sumar{
    (a: number, b: number): number;
}

let sumar: Sumar = (a: number, b: number): number =>{
    return a+b;
};

console.log("El resultado de la suma es: ", sumar(4,2));