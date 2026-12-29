const verdadeira = true;

//Let tem escopo de bloco {. . . bloco}
//Var só tem escopo de função


let nome = 'Vitor';//Criando

let nome2 = 'Vitor';

if(verdadeira){
    let nome = 'Vitor no escopo';//Criando a variável com o mesmo nome dentro do escopo
    console.log(nome, nome2);
}