let textoMensagem = document.querySelector("#textoMensagem");
let btnAlterar = document.querySelector("#btnAlterar");

btnAlterar.addEventListener("click", () => {

    textoMensagem.innerText = "Texto alterado com JavaScript!";

});