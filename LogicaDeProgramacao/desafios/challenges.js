
        // Remove espaços e transforma o texto em minúsculas para comparar respostas.
        function normalize(value) {
            return value.trim().replace(/\s+/g, '').toLowerCase();
        }

        // Compara o que foi digitado com data-answer definido no HTML.
        function isAnswerCorrect(input) {
            const typed = normalize(input.value);
            const answer = normalize(input.dataset.answer);

            // O usuário pode digitar break ou break;.
            if (answer === 'break') {
                return typed === 'break' || typed === 'break;';
            }

            return typed === answer;
        }

        // Valida uma lacuna e mostra explicação ou dica abaixo dela.
        function validateInput(input) {
            input.classList.remove('correct', 'wrong', 'empty');
            const feedback = input.nextElementSibling;

            if (input.value.trim() === '') {
                input.classList.add('empty');
                if (feedback) {
                    feedback.textContent = '';
                    feedback.className = 'feedback';
                }
                return null;
            }

            const correct = isAnswerCorrect(input);
            input.classList.add(correct ? 'correct' : 'wrong');
            if (feedback) {
                feedback.className = `feedback ${correct ? 'correct' : 'wrong'}`;
                feedback.textContent = correct
                    ? getCorrectExplanation(input)
                    : getWrongHint(input);
            }
            return correct;
        }

        // Explicações mostradas somente quando uma lacuna está correta.
        const correctExplanations = {
            1: [
                '>= inclui o próprio 18; como 20 é maior que 18, a condição é verdadeira.',
                '>= inclui o próprio 20; 20 é igual a 20, então a condição é verdadeira.',
                '!== compara valor e tipo. 20 e 20 são iguais em valor e tipo, então o resultado é false.',
                '&& exige que todas as partes sejam verdadeiras; 20 >= 18 é true e temCarteira também é true.',
                '|| retorna o primeiro valor verdadeiro. 0 é falsy, então a expressão continua e retorna "visitante".',
                '&& retorna o primeiro valor falsy. "Vitor" é truthy, então a expressão continua até 0.',
                '&& retorna o primeiro valor falsy. O 0 é falsy, então "Maria" nem chega a ser avaliada.'
            ],
            2: [
                '>= inclui o 0; a hora 15 é maior que 0.',
                '<= inclui o 11; a hora 15 não está nesse intervalo.',
                '>= inclui o 12; a hora 15 é maior que 12.',
                '<= inclui o 17; a hora 15 é menor ou igual a 17.',
                '>= inclui o 18; a hora 15 não está nesse intervalo.',
                '<= inclui o 23; a hora 15 é menor ou igual a 23.',
                '>= inclui o próprio 1000; a pontuação é exatamente 1000.'
            ],
            3: [
                'getDay() retorna 0 para domingo.',
                'getDay() retorna 1 para segunda.',
                'getDay() retorna 2 para terça.',
                'getDay() retorna 3 para quarta.',
                'getDay() retorna 4 para quinta.',
                'getDay() retorna 5 para sexta.',
                'getDay() retorna 6 para sábado.',
                'break interrompe o switch após executar o caso 0.',
                'break interrompe o switch após executar o caso 1.',
                'break interrompe o switch após executar o caso 2.',
                'break interrompe o switch após executar o caso 3.',
                'break interrompe o switch após executar o caso 4.',
                'break interrompe o switch após executar o caso 5.',
                'break interrompe o switch após executar o caso 6.',
                'break também interrompe o switch no default; assim, nenhum caso seguinte é executado.'
            ],
            'intermediario-1': [
                '&& exige que todas as partes sejam verdadeiras; 18 >= 18 é true e possuiIngresso é true.',
                '|| precisa de pelo menos uma parte verdadeira. Aqui idade < 18 é false e !possuiIngresso é false.',
                '|| retorna o primeiro valor verdadeiro. A string vazia é falsy, então retorna "visitante".',
                '&& retorna o primeiro valor falsy. "Ana" é truthy, então a expressão continua até 0.',
                '&& retorna o primeiro valor falsy. O 0 é falsy, então "Maria" não é avaliada.'
            ],
            'intermediario-2': [
                '>= inclui o próprio 7; a nota é exatamente 7.',
                '>= inclui o próprio 75; a frequência é exatamente 75.',
                '>= inclui o próprio 5; a nota 7 é maior que 5.',
                '>= inclui o próprio 75; a frequência é exatamente 75.'
            ],
            'intermediario-3': [
                '|| retorna o primeiro valor verdadeiro. Uma string vazia é falsy, então usa "Visitante".',
                '>= inclui o próprio 10; com 10 pontos, o nível é "experiente".'
            ],
            'avancado-1': [
                '< verifica nota menor que 0; uma nota negativa deve ser inválida.',
                '|| aceita uma nota menor que 0 ou maior que 100 como inválida.',
                '>= inclui o próprio 90; 95 está na faixa Excelente.',
                '>= inclui o próprio 70; notas de 70 a 89 são Bom.',
                '>= inclui o próprio 50; notas de 50 a 69 são Regular.'
            ],
            'avancado-2': [
                'querySelector busca o elemento .form no documento.',
                'preventDefault impede que o submit recarregue a página.',
                'querySelector busca o campo #idade dentro do formulário.',
                'Number converte o texto digitado em número para cálculos.'
            ],
            'avancado-3': [
                'getStatus(0) deve executar o case 0 e retornar Pendente.',
                'getStatus(1) deve executar o case 1 e retornar Em andamento.',
                'getStatus(2) deve executar o case 2 e retornar Concluído.'
            ],
            'intermediario-4': [
                '>= inclui o próprio 35; uma temperatura de 35 ou mais entra em alerta.',
                '|| aceita temperatura alta ou umidade alta como alerta.',
                '>= inclui o próprio 90; uma umidade de 90 ou mais entra em alerta.',
                '>= inclui o próprio 25; a faixa agradável começa em 25.',
                '&& exige temperatura maior ou igual a 25 e menor que 35.',
                '< exclui o próprio 35; 35 pertence ao alerta.',
                '&& exige também que a umidade seja menor que 90.',
                '< exclui o próprio 90; 90 pertence ao alerta.',
                '>= inclui o próprio 15; a faixa fresca começa em 15.',
                '&& exige temperatura maior ou igual a 15 e menor que 25.',
                '< exclui o próprio 25; 25 pertence à faixa agradável.'
            ],
            'intermediario-5': [
                '|| aceita usuário vazio ou senha vazia como dados incompletos.',
                '=== compara usuário e texto com valor e tipo.',
                '&& exige usuário admin e senha correta ao mesmo tempo.',
                '=== compara senha e texto com valor e tipo.',
                '&& exige login válido e conta ativa.',
                '&& exige login válido e conta desativada.'
            ],
            'intermediario-6': [
                'case 1 representa a opção de soma.',
                '+ realiza a soma entre a e b.',
                'break impede que o case 2 execute após a soma.',
                'case 2 representa a opção de subtração.',
                '- realiza a subtração entre a e b.',
                'break impede que o case 3 execute após a subtração.',
                'case 3 representa a opção de multiplicação.',
                '* realiza a multiplicação entre a e b.',
                'break impede que o default execute após a multiplicação.',
                'break interrompe o switch no default.'
            ],
            'avancado-4': [
                'querySelector busca o elemento .form no documento.',
                'preventDefault impede o envio padrão e recarga da página.',
                'Number converte o texto do peso em número.',
                'querySelector busca o campo #peso dentro do formulário.',
                'Number converte o texto da altura em número.',
                'querySelector busca o campo #altura dentro do formulário.',
                '|| aceita peso inválido ou altura inválida como dados incompletos.',
                '< identifica IMC abaixo de 18.5.',
                '>= inclui o próprio 18.5 na faixa Normal.',
                '&& exige IMC maior ou igual a 18.5 e menor que 25.',
                '< exclui o próprio 25; 25 pertence à faixa Acima.',
                '>= inclui o próprio 25 na faixa Acima.'
            ],
            'avancado-5': [
                'querySelector busca o formulário .form.',
                'preventDefault impede a recarga no submit.',
                'querySelector busca o campo #nome dentro do formulário.',
                'Number converte o texto da idade em número.',
                'querySelector busca o campo #idade dentro do formulário.',
                'querySelector busca o checkbox #permissao.',
                '|| aceita nome vazio ou idade inválida.',
                '<= inclui o próprio 0; idade zero é inválida.',
                '>= inclui o próprio 18; maioridade começa em 18.',
                '&& exige idade maior ou igual a 18 e uma alternativa de permissão.',
                '|| aceita permissão marcada ou idade maior ou igual a 21.',
                '>= inclui o próprio 21; 21 já possui acesso alternativo.',
                '? escolhe Entrada liberada quando podeEntrar é true.'
            ],
            'avancado-6': [
                'case 1 transforma o código 1 em status Ativo.',
                'break impede que o case 2 execute após o case 1.',
                'case 2 transforma o código 2 em status Pausado.',
                'break impede que o default execute após o case 2.',
                'break interrompe o switch no default.',
                '=== compara status e texto com valor e tipo.',
                '&& exige status Ativo e pontos maiores ou iguais a 100.',
                '>= inclui o próprio 100; 100 pontos é Premium.',
                '=== compara status e texto com valor e tipo.',
                '|| aceita status Ativo ou pontos maiores ou iguais a 50.',
                '>= inclui o próprio 50; 50 pontos é Participante.'
            ]
        };

        // Descobre a posição da lacuna dentro do challenge.
        function getInputIndex(input) {
            const challenge = input.closest('.challenge');
            const inputs = [...challenge.querySelectorAll('.blank')];
            return inputs.indexOf(input);
        }

        // Busca a explicação correta usando challenge e posição da lacuna.
        function getCorrectExplanation(input) {
            const challenge = input.closest('.challenge');
            const level = challenge.dataset.level || 'iniciante';
            const challengeNumber = Number(challenge.dataset.challenge);
            const key = level === 'iniciante' ? challengeNumber : `${level}-${challengeNumber}`;
            const index = getInputIndex(input);
            return correctExplanations[key][index];
        }

        // Mostra uma dica diferente conforme o erro digitado.
        function getWrongHint(input) {
            const typed = normalize(input.value);
            const expected = normalize(input.dataset.answer);

            if (typed === '=') {
                return 'Um único = atribui valor. Aqui você precisa comparar, não atribuir.';
            }
            if (typed === '==') {
                return '== compara apenas valor e permite tipos diferentes. Neste challenge, use a comparação estrita indicada pelo resultado esperado.';
            }
            if (typed === '===') {
                return '=== compara valor e tipo. Verifique se o resultado esperado pede igualdade ou diferença.';
            }
            if (typed === '!=') {
                return '!= compara diferença sem verificar o tipo. O challenge pede diferença estrita.';
            }
            if (typed === '!==') {
                return '!== compara valor e tipo. Veja se o resultado esperado é true ou false para 20 e 20.';
            }
            if (typed === '>') {
                return expected === '>='
                    ? '> exclui o valor igual. Para incluir o próprio limite, use >=.'
                    : '> é maior estritamente; confira se o limite deve ser incluído.';
            }
            if (typed === '<') {
                return expected === '<='
                    ? '< exclui o valor igual. Para incluir o próprio limite, use <=.'
                    : '< é menor estritamente; confira se o limite deve ser incluído.';
            }
            if (typed === '>=') {
                return expected === '>'
                    ? '>= inclui o próprio limite; o resultado esperado pede apenas maior, sem igualdade.'
                    : '>= inclui o próprio limite. Confira se a condição realmente deve incluir o número.';
            }
            if (typed === '<=') {
                return expected === '<'
                    ? '<= inclui o próprio limite; o resultado esperado pede apenas menor, sem igualdade.'
                    : '<= inclui o próprio limite. Confira se a condição realmente deve incluir o número.';
            }
            if (typed === '&&') {
                return expected === '||'
                    ? '&& exige que todas as partes sejam verdadeiras. Aqui o curto-circuito usa ||, que aceita pelo menos uma parte verdadeira.'
                    : '&& exige todas as partes verdadeiras. Confira se a expressão precisa de todas ou apenas de uma.';
            }
            if (typed === '||') {
                return expected === '&&'
                    ? '|| aceita apenas uma parte verdadeira. Aqui a expressão precisa de todas as partes verdadeiras, então use &&.'
                    : '|| aceita pelo menos uma parte verdadeira. Confira se a expressão precisa de todas ou apenas de uma.';
            }
            if (typed === 'break') {
                return expected === 'break'
                    ? 'O break deve ser escrito exatamente como break.'
                    : 'break interrompe o switch. Nesta lacuna, o conteúdo esperado é outro operador ou número.';
            }
            if (typed === 'return') {
                return 'return sai da função inteira. Aqui o desafio pede break para sair apenas do switch.';
            }
            if (/^\d+$/.test(typed) && expected === 'break') {
                return 'Esta lacuna precisa de break, não de número. O break impede que o switch continue para o próximo caso.';
            }
            if (/^\d+$/.test(typed) && /^\d+$/.test(expected)) {
                return `getDay() usa números de 0 a 6. O número ${typed} não corresponde ao caso esperado desta linha.`;
            }
            if (typed === 'true' || typed === 'false') {
                return 'Nesta lacuna você precisa de um operador, não de um valor booleano.';
            }

            return `A resposta digitada não corresponde à lacuna. Releia o resultado esperado e o operador necessário.`;
        }

        // Verifica todas as lacunas ao clicar em Verificar challenge.
        function validateChallenge(challenge) {
            const inputs = [...challenge.querySelectorAll('.blank')];
            const results = inputs.map(validateInput);
            const result = challenge.querySelector('.result');
            const filled = results.filter(value => value !== null);
            const correctCount = results.filter(value => value === true).length;

            result.classList.remove('correct', 'wrong');

            if (filled.length === 0) {
                result.textContent = 'Preencha pelo menos uma lacuna.';
                result.classList.add('wrong');
                return;
            }

            if (correctCount === inputs.length) {
                result.textContent = 'Challenge completo! Todas as lacunas estão corretas.';
                result.classList.add('correct');
                saveChallenge(challenge);
                return;
            }

            result.textContent = `${correctCount}/${inputs.length} lacunas corretas.`;
            result.classList.add('wrong');
        }

            // Cria uma chave única para armazenar cada challenge.
            function getStorageKey(challenge) {
                const level = challenge.dataset.level || 'iniciante';
                return `challenge-${level}-${challenge.dataset.challenge}`;
            }

            // Retorna true somente quando todas as lacunas estão preenchidas e corretas.
            function isChallengeComplete(challenge) {
                const inputs = [...challenge.querySelectorAll('.blank')];
                return inputs.every(input => input.value.trim() !== '' && isAnswerCorrect(input));
            }

            // Armazena todas as respostas em localStorage.
            function saveChallenge(challenge) {
                const inputs = [...challenge.querySelectorAll('.blank')];
                const answers = inputs.map(input => input.value);
                const result = challenge.querySelector('.result');

                try {
                    localStorage.setItem(getStorageKey(challenge), JSON.stringify(answers));
                } catch (error) {
                    result.textContent = 'Challenge correto, mas não foi possível armazenar as respostas neste navegador.';
                    result.classList.remove('correct');
                    result.classList.add('wrong');
                }
            }

            // Remove respostas armazenadas quando o challenge deixa de estar completo.
            function removeStoredChallenge(challenge) {
                const result = challenge.querySelector('.result');

                try {
                    localStorage.removeItem(getStorageKey(challenge));
                } catch (error) {
                    result.textContent = 'Não foi possível remover respostas armazenadas neste navegador.';
                    result.classList.remove('correct');
                    result.classList.add('wrong');
                }
            }

            // Recupera respostas armazenadas e restaura os campos.
            function restoreChallenge(challenge) {
                const result = challenge.querySelector('.result');
                let stored;

                try {
                    stored = localStorage.getItem(getStorageKey(challenge));
                } catch (error) {
                    result.textContent = 'Não foi possível carregar respostas armazenadas neste navegador.';
                    result.classList.add('wrong');
                    return;
                }

                if (!stored) return;

                let answers;
                try {
                    answers = JSON.parse(stored);
                } catch (error) {
                    result.textContent = 'As respostas armazenadas estão inválidas e não puderam ser carregadas.';
                    result.classList.add('wrong');
                    return;
                }

                const inputs = [...challenge.querySelectorAll('.blank')];
                if (!Array.isArray(answers) || answers.length !== inputs.length) {
                    result.textContent = 'As respostas armazenadas não correspondem ao challenge atual.';
                    result.classList.add('wrong');
                    return;
                }

                inputs.forEach((input, index) => {
                    input.value = answers[index];
                    validateInput(input);
                });

                if (isChallengeComplete(challenge)) {
                    result.textContent = 'Respostas corretas restauradas. Clique na seta para revisar.';
                    result.classList.add('correct');
                    setCollapsed(challenge, true);
                }
            }

            // Recolhe ou expande um challenge e atualiza a seta.
            function setCollapsed(challenge, collapsed) {
                const toggle = challenge.querySelector('.toggle-challenge');
                challenge.classList.toggle('collapsed', collapsed);
                toggle.textContent = collapsed ? '▶' : '▼';
                toggle.setAttribute('aria-expanded', String(!collapsed));
                toggle.setAttribute('aria-label', collapsed ? 'Expandir challenge' : 'Recolher challenge');
            }

            // Recolhe ou expande todos os challenges dentro do bloco iniciante.
            function setBlockCollapsed(block, collapsed) {
                const toggle = block.querySelector('.toggle-block');
                block.classList.toggle('collapsed', collapsed);
                toggle.textContent = collapsed ? '▶' : '▼';
                toggle.setAttribute('aria-expanded', String(!collapsed));
                toggle.setAttribute('aria-label', collapsed ? 'Expandir todos os challenges' : 'Recolher todos os challenges');
            }

            // Salva quando todas as respostas estão corretas; remove caso contrário.
            function updateChallengeState(challenge) {
                if (isChallengeComplete(challenge)) {
                    saveChallenge(challenge);
                } else {
                    removeStoredChallenge(challenge);
                }
            }

        // Cria feedback abaixo de cada lacuna e valida enquanto o usuário digita.
        document.querySelectorAll('.blank').forEach(input => {
            input.addEventListener('input', () => {
                validateInput(input);
                updateChallengeState(input.closest('.challenge'));
            });
            const feedback = document.createElement('span');
            feedback.className = 'feedback';
            feedback.setAttribute('aria-live', 'polite');
            input.insertAdjacentElement('afterend', feedback);
        });

        // Configura seta, verificar, limpar e restauração para cada challenge.
        document.querySelectorAll('.challenge').forEach(challenge => {
            const toggle = challenge.querySelector('.toggle-challenge');
            toggle.addEventListener('click', () => {
                setCollapsed(challenge, !challenge.classList.contains('collapsed'));
            });

            challenge.querySelector('.check').addEventListener('click', () => {
                validateChallenge(challenge);
            });

            challenge.querySelector('.clear').addEventListener('click', () => {
                challenge.querySelectorAll('.blank').forEach(input => {
                    input.value = '';
                    input.classList.remove('correct', 'wrong', 'empty');
                });

                const result = challenge.querySelector('.result');
                result.textContent = '';
                result.classList.remove('correct', 'wrong');
                removeStoredChallenge(challenge);
            });

            restoreChallenge(challenge);
        });

        // Configura a seta que recolhe ou expande todo o bloco iniciantes.
        document.querySelectorAll('.level-block').forEach(block => {
            const toggle = block.querySelector('.toggle-block');
            toggle.addEventListener('click', () => {
                setBlockCollapsed(block, !block.classList.contains('collapsed'));
            });
        });
    