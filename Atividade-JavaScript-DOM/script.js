// Exercício 1 - Verificar idade
const idadePessoa = 20;

if (idadePessoa >= 18) {
    console.log("Maior de idade");
} else {
    console.log("Menor de idade");
}


// Exercício 2 - Contar de 1 até 10
for (let numero = 1; numero <= 10; numero++) {
    console.log(numero);
}


// Exercício 3 - Lista de tecnologias
const tecnologias = ["HTML", "CSS", "JavaScript", "Git"];

tecnologias.forEach(function(tecnologia) {
    console.log(tecnologia);
});


// Exercício 4 - Trocar texto
const titulo = document.querySelector("#titulo");
const botao = document.querySelector("#botao");

botao.addEventListener("click", function() {
    titulo.textContent = "O texto foi trocado!";
});


// Exercício 5 - Mudar classe
const caixa = document.querySelector("#caixa");
const botaoCaixa = document.querySelector("#botaoCaixa");

botaoCaixa.addEventListener("click", function() {
    caixa.classList.toggle("ativa");
});


// Exercício 6 - Mostrar o que foi digitado
const nome = document.querySelector("#nome");
const mostrar = document.querySelector("#mostrar");
const resposta = document.querySelector("#resposta");

mostrar.addEventListener("click", function() {
    resposta.textContent = nome.value;
});


// Exercício 7 - Verificar idade digitada
const idade = document.querySelector("#idade");
const verificar = document.querySelector("#verificar");
const resultado = document.querySelector("#resultado");

verificar.addEventListener("click", function() {
    const idadeDigitada = Number(idade.value);

    if (idade.value === "") {
        resultado.textContent = "Digite uma idade";
    } else if (idadeDigitada >= 18) {
        resultado.textContent = "Acesso liberado";
    } else {
        resultado.textContent = "Acesso negado";
    }
});


// Exercício 8 - Adicionar item na lista
const adicionar = document.querySelector("#adicionar");
const lista = document.querySelector("#lista");

adicionar.addEventListener("click", function() {
    const itemNovo = document.createElement("li");
    itemNovo.textContent = "Novo item";
    lista.appendChild(itemNovo);
});


// Exercício 9 - Adicionar e remover item
const item = document.querySelector("#item");
const adicionarItem = document.querySelector("#adicionarItem");
const listaItens = document.querySelector("#listaItens");

adicionarItem.addEventListener("click", function() {
    const texto = item.value;

    if (texto !== "") {
        const itemNovo = document.createElement("li");
        itemNovo.textContent = texto;

        itemNovo.addEventListener("click", function() {
            itemNovo.remove();
        });

        listaItens.appendChild(itemNovo);
        item.value = "";
    }
});


// Exercício 10 - Formulário sem atualizar a página
const formulario = document.querySelector("#formulario");
const nomeForm = document.querySelector("#nomeForm");
const mensagem = document.querySelector("#mensagem");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    mensagem.textContent = "Olá, " + nomeForm.value + "! Formulário enviado.";
});
