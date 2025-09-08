// Atividade 01 Javascript //
// Escrever um programa que leia um númerp e imprima se este número é par ou impar. //

const prompt = require ('prompt-sync')();
var numero = prompt("Digite um número: ");

if(numero % 2 == 0){
    console.log("Número é par");
}

else{
    console.log("Número é impar");
}
//comentario//