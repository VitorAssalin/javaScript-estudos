# Exibição de Data e Hora Atual

Exercício prático em JavaScript que captura a data e o horário atuais do sistema e os exibe por extenso na tela, utilizando manipulação do DOM e estilização com CSS.

A estrutura base do projeto (HTML e CSS) foi desenvolvida a partir do **"Modelo"**.

## 🔗 Demonstração

Acesse o projeto online pelo GitHub Pages:  
[Visualizar projeto](https://vitorassalin.github.io/javaScript-estudos/LogicaDeProgramacao/exercicio/DataSemana/)

## 🛠️ Tecnologias Utilizadas

* **HTML5** — Estrutura da página (baseada no "Modelo")
* **CSS3** — Estilização, variáveis de cor (`:root`) e fonte *Open Sans*
* **JavaScript** — Manipulação de datas com `Date`, arrays, funções e atualização do DOM

## ⚙️ Como Funciona

O arquivo `assets/js/main.js` reúne três formas diferentes de resolver o mesmo problema:

1. **Com Arrays (solução ativa):** utiliza dois arrays (`semana` e `meses`) para mapear diretamente os índices retornados por `getDay()` e `getMonth()`, deixando o código mais curto e limpo.
2. **Com `switch/case` (comentado):** faz a mesma conversão de dias e meses usando estruturas condicionais dentro das funções `getDiaDaSemana` e `getNomeMes`.
3. **Com método nativo `toLocaleString` (comentado):** aproveita a formatação nativa do JavaScript em português (`pt-BR`) com as opções `dateStyle: 'full'` e `timeStyle: 'short'`.

Na solução ativa, a função `zeroAEsquerda(num)` garante que horas e minutos menores que 10 apareçam com dois dígitos (ex.: `09:05`), e `criaData(data)` monta o texto final exibido no `<h1>` dentro de `.container` via `innerHTML`.
