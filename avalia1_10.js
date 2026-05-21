//crie um programa que receba o nome de um insumo industrial, a quantidade atual em estoque e a quantidade minima necessaria. O programa deve calcular quantos itens faltam para atingir o estoque minimo e exbir uma mensagem formatada com o nome do produto e a quantidade exata a ser comprada pela equipe de suprimentos.

let produto = 'pote';
let quantidadeMinimo = 200;
let quantidadeAtual = parseInt(prompt('Digite a quantidade atual:'));

if(quantidadeAtual < quantidadeMinimo){
alert(`A quantidade a ser comprada para atingir o estoque minimo de vigas é ${quantidadeMinimo - quantidadeAtual}`);
}

else if(quantidadeAtual == quantidadeMinimo){
    alert('O estoque atual está exatamente cumprindo a quantidade mínima');
}

else{
    alert(`O estoque atual é maior que o mínimo necessário`);
}