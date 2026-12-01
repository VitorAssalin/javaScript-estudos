# Calculadora de IMC

Este exercício foi desenvolvido a partir da estrutura base da pasta [`Modelo`](../Modelo/), aplicando na prática conceitos fundamentais de desenvolvimento front-end e lógica de programação com JavaScript.

## Finalidade
- **Reaproveitamento de Estrutura:** Utiliza a organização inicial de pastas e estilos do `Modelo` como ponto de partida.
- **Prática de Lógica e DOM:** Consolida a captura de eventos de formulário, validação de entradas e manipulação dinâmica de elementos HTML e classes CSS.

## Características Técnicas do Projeto

### HTML (`index.html`)
- **Tabela de Referência:** Estrutura tabular (`<table>`) exibindo as faixas de IMC e suas classificações logo acima da área de cálculo.
- **Formulário Semântico:** Campos de entrada para **peso** e **altura** associados a `<label>` e um container (`#resultado`) reservado para exibir as respostas dinamicamente.

### CSS (`assets/css/style.css`)
- **Variáveis e Tipografia:** Uso de variáveis CSS (`:root`) para padronização da paleta de cores e importação da fonte *Open Sans*.
- **Layout Responsivo:** Container centralizado com largura máxima definida e estilização consistente para inputs, foco e botões com efeito `:hover`.
- **Feedback Visual:** Classes dedicadas (`.paragrafo-resultado` e `.bad`) que diferenciam visualmente mensagens de sucesso e de erro.

### JavaScript (`assets/js/main.js`)
- **Controle de Eventos:** Interceptação do envio do formulário via `addEventListener('submit')` com `event.preventDefault()`, evitando o recarregamento da página.
- **Validação com *Early Return*:** Conversão dos valores para `Number` e verificação imediata de entradas inválidas, interrompendo a execução antes do cálculo.
- **Modularização em Funções:** Separação clara de responsabilidades entre cálculo (`getImc`), classificação por faixas (`getNivelImc`), criação de elementos (`criaP`) e renderização na tela (`setResultado`).

## Visualização Online (GitHub Pages)
👉 **[Clique aqui para visualizar a Calculadora de IMC](https://vitorassalin.github.io/javaScript-estudos/LogicaDeProgramacao/exercicio/IMC/)**