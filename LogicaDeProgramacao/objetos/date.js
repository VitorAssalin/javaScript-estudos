//https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Date
//Comeca com letra maiuscula 
/*
  * Marco zero 
const tresHoras = 60 * 60 * 3 * 1000; 
const umDia = 60 * 60 * 24 * 1000;
const data = new Date(0 + tresHoras + umDia);// 01/01/1970 Timestamp unix ou época unix
 */

//const data  = new Date(2019, 3, 20, 15, 14, 27, 999);//Sequência de parâmetros(Number) -> Ano, Mes(-1), Dia, Hora, Segundo, Milésimo de segundo 

const data = new Date('2019-04-20 20:20:59.100'); //Valor do tipo String(Mais comum)
//Para pegar um elemento específico da data
console.log('Dia', data.getDate());
console.log('Mês', data.getMonth() + 1);//Pois começa do índice 0 
console.log('Ano', data.getFullYear());
console.log('Hora', data.getHours());
console.log('Min', data.getMinutes());
console.log('Seg', data.getSeconds());
console.log('Ms', data.getMilliseconds());
console.log('Dia da Semana', data.getDay()); //0 - Domingo, 6 - Sábado

console.log(data.toString());

console.log(Date.now()); //Do ponto zero até o atual em milésimos de segundo

const date = new Date (1797601239722); //Milésimos gerados por Date.now
console.log(date.toString()); //Converte para a data atual


function zeroAEsquerda (num){
    return num >= 10 ? num : `0${num}`;
}

function formataData(data) {
    //console.log(data);
    const dia = zeroAEsquerda(data.getDate());
    const mes = zeroAEsquerda(data.getMonth() + 1);
    const ano = zeroAEsquerda(data.getFullYear());
    const hora = zeroAEsquerda(data.getHours());
    const min = zeroAEsquerda(data.getMinutes());
    const seg = zeroAEsquerda(data.getSeconds());

    return `${dia}/${mes}/${ano} ${hora}:${min}:${seg}`;
}

const data2= new Date();
const dataBrasil = formataData(data2);
console.log(dataBrasil);