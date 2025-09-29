// Solicitamos el valor en pesos colombianos
let valor_pesos = parseFloat(prompt("Ingrese el de COP a convertir en dolares: "));

// Realizamos la conversión
let valor_dolares = valor_pesos / 4000; // 4000 representa el valor del dolar

// Mostramos el reultado con una alerta
alert("Valor en dolares: " + valor_dolares + "$");