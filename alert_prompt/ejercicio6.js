//Horas de sueño promedio: pide al usuario que ingrese las 
// horas que ha dormido durante los 3 últimos días
// (día por día). Luego, muestra un mensaje indicando 
// si el promedio es mayor, menor o igual a las 8 horas 
// recomendadas, puedes agregar un mensaje personalizado. 
let dia1 = parseFloat(prompt("Ingrese las horas dormidas en el día 1:"));
let dia2 = parseFloat(prompt("Ingrese las horas dormidas en el día 2:"));
let dia3 = parseFloat(prompt("Ingrese las horas dormidas en el día 3:"));
let promedio = (dia1 + dia2 + dia3) / 3;
alert("Promedio de horas de sueño: " + promedio.toFixed(2));

if (promedio > 8) 
    {
        alert("SEXTO EJERCICIO\n Dormiste más de lo recomendado. ¡Cuidado con excederte! CUIDA TU SALUD -.-");
    } else if (promedio < 8) 
        {
            alert("SEXTO EJERCICIO\n Dormiste menos de lo recomendado. ¡Necesitás descansar más CORRE e-e!");
        } else 
            {
                alert("SEXTO EJERCICIO\n Dormiste justo las 8 horas recomendadas. ¡Excelente! :3");
            }