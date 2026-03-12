
let inputItem = document.querySelector("#inputItem");
let btnAdicionar = document.querySelector("#btnAdicionar");
let listaItens = document.querySelector("#listaItens");

btnAdicionar.addEventListener("click", () => {

    let item = inputItem.value;
    let novoItem = document.createElement("li");
    novoItem.innerText = item;
    listaItens.appendChild(novoItem);
    inputItem.value = "";

});