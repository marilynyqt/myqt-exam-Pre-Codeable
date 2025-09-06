//Conversión de moneda: pide al usuario un monto en su moneda 
//local y conviértelo a dólares estadounidenses y euros. 
//Usa tasas de cambio fijas para la conversión. 
let montoLocal = parseFloat(prompt("Ingrese el monto en su moneda local (Soles):"));
let tasa_Dolar = 3.8;
let tasa_Euro = 4.1;   
let enDolares = (montoLocal / tasa_Dolar).toFixed(2);
let enEuros = (montoLocal / tasa_Euro).toFixed(2);
alert("QUINTO EJERCICIO\n Monto ingresado: S/ " + montoLocal);
alert("En dólares: $" + enDolares);
alert("En euros: €" + enEuros);