// Atividade 02 Javascript //
// Escrever um programa que leia um número e mostre o maior entre eles. //

var prompt =require('prompt-sync')();
var numero1 = prompt("Digite o primeiro número: ");
var numero2 = prompt("Digite o segundo número: ");
var numero3 = prompt("Digite o terceiro número: ");

let Maior = numero1;

if(Number(numero2) > Number(numero1))
    Maior = numero2;
if(numero3 > Maior)
    Maior = numero3;

console.log("O maior é:", Maior);