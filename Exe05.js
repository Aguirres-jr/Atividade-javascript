/** Determine se um dado numero é primo ou não */

var prompt = require('prompt-sync')();
var numero = prompt("Digite um valor:");
var divisores = 0;
for(var count = 1 ; count <=numero ; count++){
    if(numero % count == 0 )
        divisores++;
    if(divisores == 2)
        console.log("É primo:",count);
    else 
        console.log("Não é primo:", count);
}