// Aca se hace uso de una funcion y se usa ? para establecer un parámetro opcional cuando se llame la
// función saludar.

function saludar(nombre: string, saludo?: string): string{
    if (saludo){
        return `${saludo}, ${nombre}`;
    } else {
        return `Hola, ${nombre}!`;
    }
}

console.log(saludar("David"));
console.log(saludar("Felipe","Bienvenido"));

// Parámetros múltiples

function sumarTodos(...numeros: number[]): number{                   // los tres puntos "..." significan que
    return numeros.reduce((acumulado, actual) => acumulado+actual,0);  // la funcion acepta cualquier cantidad
                                                                        // de argumentos y los agrupa en un array 
}

console.log("Resultado de sumar todos: ", sumarTodos(1,2,3,4,5))

// Sintaxis reduce
// array.reduce(callBackFunction, valorInicial)
// callbackFuntion = (acumulador, valorActual)=>{return nuevoAcumulador}

// Valores por Defecto

function despedir(nombre:string, despedida: string = "Adios"):string{
    return `${despedida}, ${nombre}`;
}

console.log(despedir("David"));
console.log(despedir("David","Hola"));