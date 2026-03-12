// Captura os elementos da página
//querySelector() (seleciona o elemento da página)
let inputNome = document.querySelector("#nomeUsuario");
let btnMostrar = document.querySelector("#btnMostrar");
let mensagem = document.querySelector("#mensagem");

// Evento de clique no botão
// Faz o botão funcionar quando o botão é clicado
btnMostrar.addEventListener("click", () => {

    // Captura o valor digitado usando .value (pega o texto digitado)
    let nome = inputNome.value;

    // Exibe a mensagem na página
    //mostra o texto dentro do elemento 
    mensagem.innerText = `Olá ${nome}, seja bem-vindo!`;
    mensagem.className = "text-success fw-bold";

});