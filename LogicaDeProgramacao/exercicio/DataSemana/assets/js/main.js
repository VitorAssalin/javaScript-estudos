/*Jeito complexo usando Switch/Case dentro de funções
const h1 = document.querySelector ('.container h1');

const data = new Date();

function getDiaDaSemana(diaSemana) {

    let textoSemana;

    switch (diaSemana) {
        case 0:
            textoSemana = 'Domingo';
            break;
        case 1:
            textoSemana = 'Segunda-feira';
            break;
        case 2:
            textoSemana = 'Terça-feira';
            break;
        case 3:
            textoSemana = 'Quarta-feira';
            break;
        case 4:
            textoSemana = 'Quinta-feira';
            break;
        case 5:
            textoSemana = 'Sexta-feira';
            break;
        case 6:
            textoSemana = 'Sábado';
            break;
        default:
            textoSemana = 'Dia Semanal não existe';
            break;
    }

    return textoSemana;
}

function getNomeMes(mes) {

    let textoMes;

    switch (mes) {
        case 0:
            textoMes = 'Janeiro';
            break;
        case 1:
            textoMes = 'Fevereiro';
            break;
        case 2:
            textoMes = 'Março';
            break;
        case 3:
            textoMes = 'Abril';
            break;
        case 4:
            textoMes = 'Maio';
            break;
        case 5:
            textoMes = 'Junho';
            break;
        case 6:
            textoMes = 'Julho';
            break;
        case 7:
            textoMes = 'Agosto';
            break;
        case 8:
            textoMes = 'Setembro';
            break;
        case 9:
            textoMes = 'Outubro';
            break;
        case 10:
            textoMes = 'Novembro';
            break;
        case 11:
            textoMes = 'Dezembro';
            break;
        default:
            textoMes = 'Mês inserido inválido';
            break;
    }

    return textoMes;
}

function zeroAEsquerda (num){
    return num >= 10 ? num : `0${num}`;
}

function criaData (data){
const diaSemana = data.getDay();
const mes = data.getMonth();

const nomeDia = getDiaDaSemana(diaSemana);
const nomeMes = getNomeMes(mes);

return (
        `${nomeDia}, ${data.getDate()} de ${nomeMes}` + 
        ` de ${data.getFullYear()}` + 
        ` ${zeroAEsquerda(data.getHours())}:${zeroAEsquerda(data.getMinutes())}`
    ); 
}

h1.innerHTML = criaData(data);
*/

/* Jeito simplificando usando a data local do próprio Google 

const h1 = document.querySelector('.container h1');

const data = new Date();

h1.innerHTML = data.toLocaleDateString('pt-BR', {
    dateStyle: 'full',
    timeStyke: 'short'
});
*/

//Jeito simplificado sem Switch/Case
const h1 = document.querySelector('.container h1');

const data = new Date();

function getDiaDaSemana(diaSemana) {

    const semana = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']
    return semana[diaSemana];
}

function getNomeMes(mes) {

    const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
    return meses[mes];
}

function zeroAEsquerda(num) {
    return num >= 10 ? num : `0${num}`;
}

function criaData(data) {
    const diaSemana = data.getDay();
    const mes = data.getMonth();

    const nomeDia = getDiaDaSemana(diaSemana);
    const nomeMes = getNomeMes(mes);

    return (
        `${nomeDia}, ${data.getDate()} de ${nomeMes}` +
        ` de ${data.getFullYear()}` +
        ` ${zeroAEsquerda(data.getHours())}:${zeroAEsquerda(data.getMinutes())}`
    );
}

h1.innerHTML = criaData(data);


