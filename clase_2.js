//Condicionales 
/*
Operadores de comparación a dominar

    === : Igualdad estricta (compara valor Y tipo de dato). Usa siempre este.

    !== : Diferente de.

    && : Operador "Y" (ambas condiciones deben ser ciertas).

    || : Operador "O" (al menos una debe ser cierta).
*/
let temp = 30

if (temp > 25){
    console.log("Hace calor...")
}else if (temp > 15){
    console.log("El clima es agradale")
}else{
    console.log("Hace frio...")
}

// Algo de practica

hora = 10

if (hora < 12){
    console.log("Buenos dias")
}else if (hora >= 12 && hora <18){
    console.log("Buenas tardes")
}else{
    console.log("Buenas noches")
}