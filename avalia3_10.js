// Desenvolva uma logica que leia o salario bruto atual de um coloborador tecnico e o seu tempo de empresa (em anos inteiros ) Se o tempo for maior que 5anos, aplique um bonus de 10% sobre o salario bruto se for menor ou igual 5 anos, o bonus consedido é apenas 5%. Ao final apresente no console o salario bruto original o valor nominal do bonus e o salario liquido final atualizado.


let salarioBruto = 3500;
let salarioLiquido;
let tempo = parseInt(prompt('Digite há quantos anos você trabalha nesta empresa:'));
let bonusMaior;
let bonusMenor;

if(tempo >= 5){
    bonusMaior = salarioBruto * 10/100;
    salarioLiquido = salarioBruto+bonusMaior;
    alert(`Parabéns! Seu salário será de R$ ${salarioLiquido.toFixed(2)} Um aumento de R$ ${bonusMaior.toFixed(2)}`)
}

else{
    bonusMenor = salarioBruto * 5/100;
    salarioLiquido = salarioBruto+bonusMenor;
    alert(`Parabéns! Seu salário será de R$ ${salarioLiquido.toFixed(2)} Um aumento de R$ ${bonusMenor.toFixed(2)}`)
}