//Días en un mes: pide al usuario que ingrese un número 
//del 1 al 12 que represente un mes del año de Enero a 
//Diciembre, luego que ingrese un año y muestra la cantidad
// de días que tiene ese mes. Considera los años bisiestos 
// para febrero.  *Toma en cuenta los días según calendario, 
// las respuestas pueden ser 28 días, 29 días 
// (en caso de ser año bisiesto), 30 días y 31 días.
let mes = parseInt(prompt(
  "Ingrese un número del 1 al 12 para el mes (1=Enero, 12=Diciembre):"));
let anio = parseInt(prompt("Ingrese el año:"));
let dias;
switch (mes) {
  case 1: case 3: case 5: case 7: case 8: case 10: case 12:
    dias = 31;
    break;

  case 4: case 6: case 9: case 11:
    dias = 30;
    break;

  case 2:
    if ((anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0)) {
      dias = 29;
    } else {
      dias = 28;
    }
    break;

  default:
    dias = "OCTAVO EJERCICIO\n Mes inválido. Debe estar entre 1 y 12. Escribe bien no te condundas e.e";
}

alert("OCTAVO EJERCICIO\n El mes " + mes + " del año " + anio + " tiene " + dias + " días.");
