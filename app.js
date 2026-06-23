function sortear(){
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);

    if(de > ate){
        alert(`O número ${de} é maior que o número ${ate}` + "  Por favor, ajuste os valores.");
        return;
    }else{
        let totalNumeros = ate - de + 1;
        if(quantidade > totalNumeros){
            alert("A quantidade de números a serem sorteados é maior do que o intervalo disponível. Por favor, ajuste os valores.");
            return;
        }
    }
    
    let numerosSorteados = [];
    let numero;

    for(let i = 0; i < quantidade; i++){
        numero = gerarNumeroAleatorio(de, ate);

        while(numerosSorteados.includes(numero)){
            numero = gerarNumeroAleatorio(de, ate);
        }
        numerosSorteados.push(numero);
    }
    
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${numerosSorteados}</label>`;
    alterarStatusBotao();
}

function gerarNumeroAleatorio(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarStatusBotao(){
    let botao = document.getElementById('btn-reiniciar');

    if (botao.classList.contains('container__botao-desabilitado')) {
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
    }else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
    }
}
 
function reiniciar(){
    document.getElementById("quantidade").value = "";
    document.getElementById("de").value = "";
    document.getElementById("ate").value = "";
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "<label class='texto__paragrafo'>Números sorteados:  Nenhum até agora</label>";
    alterarStatusBotao();
}