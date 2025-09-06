//Comparación de dos números: pide dos números al usuario y muestra 
// cuál es mayor o si son iguales. 
let numero1c = parseInt(prompt("Ingrese el primer numero para la comparacion --->"));
let numero2c = parseInt(prompt("Ingrese el segundo numero para la comparacion --->"));
if (numero1c > numero2c) {
  alert(`CUARTO EJERCICIO\n (${numero1c} es mayor que ${numero2c})`);
} else if (numero1c < numero2c) {
  alert(`CUARTO EJERCICIO\n (${numero2c} es mayor que ${numero1c})`);
} else if (numero1c === numero2c) {
  alert(`CUARTO EJERCICIO\n Ambos números son iguales (${numero1c})`);
} else {
  alert("CUARTO EJERCICIO\n Ingrese valores numéricos válidos");
}