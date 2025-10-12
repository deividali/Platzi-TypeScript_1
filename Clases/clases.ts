export class Persona{
    //Propiedades
    nombre: string;
    edad: number;
    esDesarrollador: boolean;
    // metodo de contruccion del objeto
    constructor(nombre: string, edad: number, esDesarrollador: boolean) {
        this.nombre = nombre;
        this.edad = edad;
        this.esDesarrollador = esDesarrollador;
    }
    // metodo saludar
    saludar(): string{
        return `Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años`;
    }
    // metodos despedir
    despedir(): string{
        return `Adiós, ${this.nombre}`
    }
}
