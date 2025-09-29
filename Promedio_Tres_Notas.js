// Solicitamos las notas al usuario
let nota1 = parseFloat(prompt("Ingrese la primera nota: "));
let nota2 = parseFloat(prompt("Ingrese la segunda nota: "));
let nota3 = parseFloat(prompt("Ingrese la tercera nota: "));

// Realizamos el calculo del promedio
let promedio = ( nota1 + nota2 + nota3 ) / 3

// Mostramos el resultado con una alerta
alert("Promedio de las tres notas: " + promedio)