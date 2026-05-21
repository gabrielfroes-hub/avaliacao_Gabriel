// Desenvolva um script que solicite a idade do funcionario e se ele possui certificacao tecnica de seguranca (sim/nao) A regra de negocio estimula: o acessso a area automatizada de maquinas pesadas so e liberado se o funcionario tiver mais de 18 anos e possuir a certificacao tecnica ativa. Caso contrario, exiba qual criterio de conformidade nao foi atendido.

let idade = parseInt(prompt('Digite sua idade:'));
let certificacao = prompt('Possui a certificação necessária ativa? (sim ou não)').toLowerCase();

if(idade >= 18 && certificacao == 'sim'){
    alert('Acesso liberado');
}

else if(idade < 18 && certificacao == 'sim'){
    alert('Aceso negado devido a idade mínima de 18 anos para liberação mesmo possuíndo certicicação técnica');
}

else if(idade >= 18 && certificacao == 'não'){
    alert('Acesso negado devido a falta da certificação técnica, apesar da idade mínima correspondente');
}

else{
    alert('Acesso negado, nenhum dos requisitos foi atendido');
}