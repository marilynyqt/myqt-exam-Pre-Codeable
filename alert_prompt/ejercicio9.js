//Cálculo de promedio ponderado: solicita al usuario que ingrese
//tres notas con sus respectivos pesos y calcula el promedio 
//ponderado. Revisa la fórmula en la web y considera que los 
// pesos deben sumar 100%.
let nota1 = parseFloat(prompt("Ingrese la nota 1:"));
let peso1 = parseFloat(prompt("Ingrese el peso de la nota 1 (en porcentaje):"));
let nota2 = parseFloat(prompt("Ingrese la nota 2:"));
let peso2 = parseFloat(prompt("Ingrese el peso de la nota 2 (en porcentaje):"));
let nota3 = parseFloat(prompt("Ingrese la nota 3:"));
let peso3 = parseFloat(prompt("Ingrese el peso de la nota 3 (en porcentaje):"));
let sumaPesos = peso1 + peso2 + peso3;
if (sumaPesos !== 100) 
    {
        alert(
              "NOVENO EJERCICIO\n ¡Error! Los pesos deben sumar 100%. Actualmente suman " + sumaPesos + "%.");
    } else {
              let producto1 = nota1 * (peso1 / 100);
              let producto2 = nota2 * (peso2 / 100);
              let producto3 = nota3 * (peso3 / 100);
              let promedioPonderado = producto1 + producto2 + producto3;
              alert(
                      `NOVENO EJERCICIO\n Promedio ponderado: ${promedioPonderado.toFixed(2)}`
                    );
            }
