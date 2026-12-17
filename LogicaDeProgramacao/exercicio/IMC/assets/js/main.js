// Capturar o evento de submit
const form = document.querySelector(".form");

form.addEventListener('submit', function (event) {
    event.preventDefault();
    const inputPeso = event.target.querySelector('#peso');
    const inputAltura = event.target.querySelector('#altura');
    
    const peso = Number(inputPeso.value);
    const altura = Number(inputAltura.value);

    if(!peso){
        setResultado('Peso Invalido', false);
        return;
    }
    if(!altura){
        setResultado('Altura Invalida', false);
        return;
    }
    
    const imc = getImc(peso, altura);
    const nivelImc = getNivelImc(imc);

    const msg = `Seu IMC é ${imc} (${nivelImc.texto}).`;
    setResultado(msg, true, nivelImc.classe);
});

/*
IMC	                        Resultado
Menos do que 18,5 --->  Abaixo do peso
Entre 18,5 e 24,9 --->  Peso normal
Entre 25 e 29,9	  --->  Sobrepeso
Entre 30 e 34,9	  --->  Obesidade grau 1
Entre 35 e 39,9	  --->  Obesidade grau 2
Mais do que 40	  --->  Obesidade grau 3
 */

function getNivelImc (imc) {
    const nivel = ['Abaixo do peso', 'Peso normal', 'Sobrepeso',
         'Obesidade grau 1', 'Obesidade grau 2', 'Obesidade grau 3'];

    // 2. <-- ALTERADO: retorna um objeto { texto, classe } e corrige 18. para 18.5
    if (imc >= 39.9) return { texto: nivel[5], classe: 'obesidade-3' };
    if (imc >= 34.9) return { texto: nivel[4], classe: 'obesidade-2' };
    if (imc >= 29.9) return { texto: nivel[3], classe: 'obesidade-1' };
    if (imc >= 24.9) return { texto: nivel[2], classe: 'sobrepeso' };
    if (imc >= 18.5) return { texto: nivel[1], classe: 'normal' };
    if (imc < 18.5) return { texto: nivel[0], classe: 'abaixo-peso' };
}

function getImc (peso, altura) {
    const imc = peso / altura ** 2; // <-- removi o "peso =" duplicado
    return imc.toFixed(2);
}

function criaP() {
    const p = document.createElement('p');
    return p;
}

// 3. <-- ALTERADO: recebe o parâmetro classe e adiciona ao <p>
function setResultado(msg, isValid, classe = '') {
    const resultado = document.querySelector('#resultado');
    resultado.innerHTML = '';

    const p = criaP();
    if (isValid){
        p.classList.add('paragrafo-resultado');
        if (classe) p.classList.add(classe);
    }else{
        p.classList.add('bad');
    }
    p.innerHTML = msg;
    resultado.appendChild(p);
}