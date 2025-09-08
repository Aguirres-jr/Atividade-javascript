// Atividade 02 Javascript //
/* 
* Escreva um programa que dado o tamanho da base e da altura de um retangulo calcule a área e o perimetro;
* E dado o tamanho do lado de um quadrado calcula a área e o perímetro do mesmo
* E dado o tamanho do raio de uma circuferencia calcule o perímetro e a circuferencia
* E dados 3 lados de um triangulo calcule sua área e perímetro */

var prompt = require('prompt-sync')();
console.log("1-Retângulo \n2-Quadrado \n3-Circuferência \n4-Triângulo");
var opcao = prompt("Digite uma opção: ");

switch(opcao){
    case "1":
        console.log("A opcao selecionada foi retangulo...");
        let Base = prompt("Digite o valor da base: ");
        let Altura = prompt("Digite o valor da Altura: ");
        let AreaR = Number(Base)*Number(Altura);
        let PerimetroR = (2* Base) + (2* Altura);
        console.log("Area:",AreaR);
        console.log("Perímetro:",PerimetroR);
        break;
    case "2":
        console.log("A opcao selecionada foi Quadrado...")
        let Lado = prompt("Digite o valor do lado:");
        let AreaQ = Number(Lado)*Number(Lado);
        let PerimetroQ = 4*Lado;
        console.log("Area:", AreaQ);
        console.log("Perimetro", PerimetroQ);
        break;
    case "3":
        console.log("A opção selecionada foi Circuferência: ");
        let raio = prompt("Digite o valor do raio: ");
        let AreaC = (2* 3.1415 * Raio);
        let PreimetroC = 3.1415 * (Raio *Raio);
        console.log("Area:", AreaC);
        console.log("Perimetro", PerimetroC);
        break;
    case "4":
        console.log("A opção selecionada foi Triângulo:");
        let BaseT = prompt("Digite o valor da base:");
        let AlturaT = prompt("Digite o valor da altura");
        let AreaT = (BaseT * AlturaT) / 2;
        console.log("Area:", AreaT);
        break;
    default:
        console.log("A opção selecionada é inválida");
        break;
}