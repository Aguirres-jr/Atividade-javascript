/* Atividade 04

Ler a temperatura em Fahrenheit e converte para graus */

var prompt =require('prompt-sync')();
var fahrenheit = prompt("Digite um valor em fahrenheit: ")
var celsius = 5/9 * (Number(fahrenheit) - 32);
console.log(celsius);