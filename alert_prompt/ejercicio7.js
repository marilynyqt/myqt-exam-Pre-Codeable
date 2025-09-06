//Verificación de año bisiesto: pida al usuario que 
//ingrese un año y verifica si es un año bisiesto. 
//Luego muéstrale un mensaje afirmativo o negativo.
let anio = parseInt(prompt("Ingrese un año:"));

if ((anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0)) 
    {
        alert("SEPTIMO EJERCICIO\n El año " + anio + " es bisiesto.");
    } else 
        {
            alert("SEPTIMO EJERCICIO\n El año " + anio + " no es bisiesto.");
        }
