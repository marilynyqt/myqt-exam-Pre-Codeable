
//Verificación de mayoría de edad: crea una función que verifique 
//si una persona es mayor de edad (18 años o más). Pide la edad 
//al usuario y muestra un mensaje que indique si es mayor de edad o no.

let edad = parseInt(prompt("Ingrese su edad --> "));
switch (true) {
    case (edad >= 18):
        alert("TERCER EJERCICIO\n Usted es mayor de edad.");
    break;

    case (edad >= 0 && edad < 18):
        alert("TERCER EJERCICIO\n Usted es menor de edad.");
    break;

    default:
        alert("TERCER EJERCICIO\n Ingreso una edad válida.");
}