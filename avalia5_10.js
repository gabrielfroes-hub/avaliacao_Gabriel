//um supevisor industrial necessita resgistrar a quantidade exata de peças produzidas em uma linha de montagem durante uma semana padrao de trabalho (5 dias uteis) Utilize uma estrutura de repetiçao contado (for) para solicitar as entradas de produçao de cada um dos 5 dias. o programa deve consolidar a soma desses valores em uma variavel acumuladora e apos a saida do laço, calcular e exibir a media diaria de peças daquela semana.

let quantidade;
let soma = 0;

for(i = 1; i <= 5; i++){
    let quantidade = parseInt(prompt('Digite a quantidade de peças produzidas'));
    soma += quantidade;
}

let media = soma/5;
alert(`A média de peças produzidas é de ${media}`); 