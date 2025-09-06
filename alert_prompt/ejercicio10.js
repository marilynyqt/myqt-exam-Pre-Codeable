//Conversión de tiempo: crea una función que convierte minutos 
//en horas y minutos. Solicita al usuario un número de minutos 
//y muestra el resultado. 
function convertirMinutos(minutos) 
{
    let horas = Math.floor(minutos / 60);
    let minutosRestantes = minutos % 60;
    return { horas, minutosRestantes };
}
let totalMinutos = parseInt(prompt("Ingrese la cantidad de minutos:"), 10);
let resultado = convertirMinutos(totalMinutos);
alert(`DECIMO EJERCICIO\n${totalMinutos} minutos equivalen a ${resultado.horas} horas y ${resultado.minutosRestantes} minutos.`);
