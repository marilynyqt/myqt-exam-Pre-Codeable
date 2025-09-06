// Primer ejercicio

//Potencia: crea una función que eleve un número a una potencia dada.
//Solicita el número base y el exponente al usuario, luego muestra el resultado.
let base = parseFloat(prompt("Ingrese el número base:"));
let exponente = parseFloat(prompt("Ingrese el exponente:"));
let resultado01 = Math.pow(base, exponente);
alert("PRIMER EJERCICIO\n " + base + " elevado a la " + exponente + " es: " + resultado01);

