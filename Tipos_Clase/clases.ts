export class Persona{
    //Propiedades
    public nombre: string;  //public: es accesible desde cualquier parte
    protected edad: number; // Portected: accessible desde la clase y sus subclases
    private esDesarrollador: boolean; //private: accesible solo desde la clase
    // metodo de contruccion del objeto
    constructor(nombre: string, edad: number, esDesarrollador: boolean) {
        this.nombre = nombre;
        this.edad = edad;
        this.esDesarrollador = esDesarrollador;
    }
    // metodo saludar
    public saludar(): string{
        return `Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años`;
    }
    // metodos despedir
    private despedir(): string{
        return `Adiós, ${this.nombre}`
    }
    public obtenerEdad(): number{    // Protected method
        return this.edad;
    }

    public esDev(): boolean{        // Private method
        return this.esDesarrollador;
    }
}
