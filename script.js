// 1. Declarar una variable nombre y mostrarla en consola
let nombre = "Pedro";
console.log(nombre);

// 2. Declarar dos variables a y b y mostrar su suma
let a = 10;
let b = 5;
console.log(a + b);

// 3. Declarar una variable edad e imprimir un mensaje con ella
let edad = 20;
console.log("Tu edad es: " + edad);

// 4. Convertir un número a cadena usando .toString()
let numero = 100;
let texto = numero.toString();
console.log(texto);

// 5. Declarar una constante PI y mostrar su valor
const PI = 3.1416;
console.log(PI);

// 6. Calcular el área de un rectángulo
let base = 8;
let altura = 4;
let area = base * altura;
console.log("Área del rectángulo: " + area);

// 7. Calcular el residuo de una división usando %
let residuo = 10 % 3;
console.log("Residuo: " + residuo);

// 8. Incrementar una variable con ++
let contador = 1;
contador++;
console.log(contador);

// 9. Comparar dos números usando operadores
let num1 = 15;
let num2 = 20;

console.log(num1 > num2);
console.log(num1 < num2);
console.log(num1 == num2);

// 10. Evaluar si un número es mayor que 10
let numeroMayor = 12;

if(numeroMayor > 10){
    console.log("El número es mayor que 10");
}

// 11. Determinar si un número es par o impar
let parImpar = 8;

if(parImpar % 2 == 0){
    console.log("Es par");
}else{
    console.log("Es impar");
}

// 12. Verificar si una persona es mayor de edad
let edadPersona = 18;

if(edadPersona >= 18){
    console.log("Es mayor de edad");
}else{
    console.log("Es menor de edad");
}

// 13. Comparar dos números usando if...else
let x = 30;
let y = 20;

if(x > y){
    console.log("X es mayor");
}else{
    console.log("Y es mayor");
}

// 14. Clasificar una nota
let nota = 15;

if(nota >= 11){
    console.log("Aprobado");
}else{
    console.log("Desaprobado");
}

// 15. Usar switch para mostrar el día de la semana
let dia = 3;

switch(dia){

    case 1:
        console.log("Lunes");
        break;

    case 2:
        console.log("Martes");
        break;

    case 3:
        console.log("Miércoles");
        break;

    case 4:
        console.log("Jueves");
        break;

    case 5:
        console.log("Viernes");
        break;

    default:
        console.log("Fin de semana");
}

// 16. Imprimir números del 1 al 10 con for
for(let i = 1; i <= 10; i++){
    console.log(i);
}

// 17. Sumar los números del 1 al 100
let suma = 0;

for(let i = 1; i <= 100; i++){
    suma += i;
}

console.log("Suma total: " + suma);

// 18. Mostrar la tabla de multiplicar de un número
let tabla = 5;

for(let i = 1; i <= 12; i++){
    console.log(tabla + " x " + i + " = " + (tabla * i));
}

// 19. Contar del 10 al 1 usando while
let i = 10;

while(i >= 1){
    console.log(i);
    i--;
}

// 20. Recorrer un arreglo e imprimir sus elementos
let productos = ["Arroz", "Azúcar", "Leche", "Aceite"];

for(let i = 0; i < productos.length; i++){
    console.log(productos[i]);
}