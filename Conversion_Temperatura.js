// Solicitamos la temperatura en celcius
let temperatura_celcius = parseFloat(prompt("Ingrese la temperatura en grados celcius: "));

// Realizamos la conversión
let temperatura_fahrenheit = ( temperatura_celcius * 9 / 5 ) + 32;

// Mostramos el resultado con una alerta
alert("Temperautea en fahrenheit: " + temperatura_fahrenheit);