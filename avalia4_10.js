// crie um simulador de automcao que peça ao operador para  digitar a temperatura atual de um forno repetidamente. O laço de repetiçao condicional deve continuar rodando enquanto a temperatura informada for estritamente interior a 180c. no momento exato em que a temperatura atingir ou ultrapassar os 180c o laço deve ser interrompido e a mensagem "Temperatura estavel de operacao atingida. iniciar processo quimico" deve ser exibida.

let temperatura = 0;

while(temperatura < 180){
    temperatura = parseInt(prompt('Digite a temperatura do forno'));
    if(temperatura < 180){
        alert(`Temperatura de ${temperatura} graus C° é insuficiente`);
    }
}

alert('Temperatura estável de operação atingida, iniciando processo químico');