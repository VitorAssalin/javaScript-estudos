# Challenges de Lógica de Programação

Esta pasta reúne challenges práticos para desenvolver o raciocínio lógico em JavaScript por meio de lacunas, decisões, funções, validações, DOM e eventos.

Os exercícios foram organizados em três níveis progressivos:

- **Iniciante:** comparação, operadores lógicos, curto-circuito, `if/else`, ternário e `switch/case`.
- **Intermediário:** lógica composta, condições aninhadas, funções, fallback, validação de usuário e operações com `switch`.
- **Avançado:** validação de entradas, retornos antecipados, DOM, eventos de submit, `preventDefault`, conversão com `Number`, formulário IMC, permissões e classificação composta.

---

## Objetivo dos Challenges

O objetivo é desenvolver a capacidade de pensar o fluxo do código antes de escrever a resposta completa.

Cada challenge apresenta:

- um **objetivo breve**;
- um **resumo do tema**;
- um trecho de código com lacunas;
- entradas ou situações esperadas;
- resultados esperados;
- dicas específicas quando a resposta está incorreta;
- uma explicação curta quando a lacuna está correta.

A progressão foi planejada para aumentar a dificuldade aos poucos:

```text
Operador isolado
→ comparação simples
→ condições simples
→ curto-circuito
→ condições compostas
→ função
→ validação
→ DOM e eventos
→ combinação de várias estruturas lógicas
```

---

## Como os Challenges Funcionam

Cada lacuna é um campo editável.

Quando você digita:

- **verde:** resposta correta;
- **vermelho:** resposta incorreta;
- **neutro:** campo vazio.

Ao digitar uma resposta incorreta, o sistema apresenta uma dica relacionada ao erro. Por exemplo:

- `>` quando o limite deveria ser incluído;
- `==` quando a comparação deveria ser estrita;
- `&&` quando a expressão deveria aceitar uma alternativa com `||`;
- `return` quando o exercício pede `break` para sair do `switch`.

Quando a resposta está correta, aparece uma explicação breve dizendo por que aquele operador, número ou palavra-chave deve ser usado.

### Verificar Challenge

O botão **Verificar challenge** verifica todas as lacunas daquele exercício.

Ele informa:

- quando nenhuma lacuna foi preenchida;
- quantas lacunas estão corretas;
- quando todas as lacunas estão corretas.

Quando todas as lacunas estão corretas, o challenge é considerado concluído.

### Limpar

O botão **Limpar** apaga as respostas daquele challenge e remove a resposta armazenada no navegador.

---

## Armazenamento das Respostas

Quando todas as lacunas de um challenge estão corretas, as respostas são armazenadas no navegador usando `localStorage`.

Ao recarregar a página:

- respostas armazenadas são restauradas;
- campos corretos ficam verdes;
- explicações corretas reaparecem;
- challenges concluídos começam recolhidos;
- a seta permite expandir e revisar o exercício.

O armazenamento é separado por nível e número do challenge. Exemplos:

```text
challenge-iniciante-1
challenge-intermediario-4
challenge-avancado-6
```

As respostas ficam apenas no navegador atual. Limpar os dados do site ou usar outro navegador/aparelho não mantém o mesmo histórico.

---

## Como Usar Localmente

1. Abra a pasta `LogicaDeProgramacao/desafios`.
2. Abra o arquivo `challenges.html`.
3. Use o navegador Chrome, Edge ou outro navegador moderno.
4. Preencha as lacunas.
5. Observe a cor do campo e a dica.
6. Use **Verificar challenge** para revisar o progresso.
7. Use a seta para recolher ou expandir o exercício.

Os arquivos do projeto são:

```text
challenges.html  -> estrutura e conteúdo dos challenges
challenges.css   -> cores, layout, campos e setas
challenges.js    -> validação, dicas, explicações e armazenamento
README.md        -> orientações deste projeto
```

---

## Visualização Online pelo GitHub Pages

O projeto pode ser acessado diretamente pelo GitHub Pages usando a URL:

👉 **[Abrir Challenges de Lógica](https://vitorassalin.github.io/javaScript-estudos/LogicaDeProgramacao/desafios/challenges.html)**

Essa URL funciona quando:

1. A pasta `LogicaDeProgramacao/desafios` está no repositório remoto.
2. O arquivo `challenges.html` está na branch configurada no Pages.
3. O GitHub Pages está ativado no repositório.
4. O commit com os arquivos foi enviado para o GitHub.

---

## Conteúdo Abordado Até o Momento

Os challenges abordam:

- operadores de comparação;
- igualdade e diferença estrita;
- `&&`, `||` e `!`;
- curto-circuito;
- valores falsy;
- `if`, `else if` e `else`;
- operador ternário;
- `switch/case`;
- `break` e `default`;
- funções;
- parâmetros e retorno;
- retornos antecipados;
- fallback com `||`;
- validação de dados;
- faixas de valores;
- classificação composta;
- DOM;
- `querySelector`;
- eventos de submit;
- `preventDefault`;
- conversão com `Number`;
- formulários;
- cálculo de IMC;
- permissões e status.

---

## Dica de Estudo

Antes de preencher uma lacuna:

1. Leia o objetivo.
2. Leia o resumo do tema.
3. Observe o resultado esperado.
4. Identifique quais valores são verdadeiros ou falsos.
5. Pense no primeiro bloco ou caso que será executado.
6. Escolha o operador ou palavra-chave.
7. Preencha a lacuna.
8. Leia a explicação quando estiver correta.

O foco não é apenas acertar a lacuna. O foco é entender por que aquela resposta faz o código produzir o resultado esperado.
