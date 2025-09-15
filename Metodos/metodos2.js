// Aca se hace uso de una funcion y se usa ? para establecer un parámetro opcional cuando se llame la
// función saludar.
function saludar(nombre, saludo) {
    if (saludo) {
        return "".concat(saludo, ", ").concat(nombre);
    }
    else {
        return "Hola, ".concat(nombre, "!");
    }
}
console.log(saludar("David"));
console.log(saludar("Felipe", "Bienvenido"));
// Parámetros múltiples
function sumarTodos() {
    var numeros = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numeros[_i] = arguments[_i];
    }
    return numeros.reduce(function (acumulado, actual) { return acumulado + actual; }, 0); // la funcion acepta cualquier cantidad
    // de argumentos y los agrupa en un array 
}
console.log("Resultado de sumar todos: ", sumarTodos(1, 2, 3, 4, 5));
// Sintaxis reduce
// array.reduce(callBackFunction, valorInicial)
// callbackFuntion = (acumulador, valorActual)=>{return nuevoAcumulador}
// Valores por Defecto
function despedir(nombre, despedida) {
    if (despedida === void 0) { despedida = "Adios"; }
    return "".concat(despedida, ", ").concat(nombre);
}
console.log(despedir("David"));
console.log(despedir("David", "Hola"));
