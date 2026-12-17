//Operação ternária ser para encurtar o código - ? :

const pontuacaoUsuario = 1000;
//Operação ternária dentro de uma constante e fazendo a mesma coisa que um if else tradicional só que simplificado
const nivelUsuario = pontuacaoUsuario >= 1000 ? 'Usuário VIP' : 'Usuário normal';
console.log(nivelUsuario);

//Operação ternário no OU(||)
const corUsuario = 'Azul';
const corPadrao = corUsuario || 'Preta';

console.log(corPadrao);

//Normal(Tradicional)
if (pontuacaoUsuario >= 1000){
    console.log('Usuário VIP');

}else{
    console.log('Usuário Normal');
}