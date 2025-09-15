interface Direccion{
    calle: string;
    numero: number;
    ciudad?: string;        // El ? es una propiedad de opcional
}

let direccion: Direccion = {
    calle: "Calle falsa",
    numero: 123,
    ciudad: "Cali"
}
let direccion2: Direccion = {
    calle: "Calle falsa",
    numero: 123
}

console.log(direccion);
console.log(direccion2);

// Read Only

interface Persona{
    readonly nombre: string;
    readonly edad: number;
    readonly esDesarrollador:boolean;
}

let personaRead: Persona = {
    nombre: "David",
    edad: 31,
    esDesarrollador: false
};

console.log("Persona: ", personaRead);

// personaRead.nombre = "david";  // No se puede asignar a nombre porque es read-only

// Interfaz extendida

interface Empleado extends Persona{
    readonly puesto: string;
}

let empleadoRead: Empleado={
    nombre:"Carlos",
    edad:24,
    esDesarrollador:true,
    puesto: "Desarrollador"
}

console.log(empleadoRead)