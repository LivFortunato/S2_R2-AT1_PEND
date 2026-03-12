let inputTarefa = document.querySelector("#inputTarefa");
let btnAdicionar = document.querySelector("#btnAdicionar");
let listaTarefas = document.querySelector("#listaTarefas");
let mensagem = document.querySelector("#mensagem");

btnAdicionar.addEventListener("click", () => {

    let tarefa = inputTarefa.value;
    if (tarefa === "") {
        mensagem.innerText = "Tarefa vazia!";
        mensagem.className = "text-danger fw-bold";

    } else {
        
        let novaTarefa = document.createElement("li");
        novaTarefa.innerText = tarefa;
        listaTarefas.appendChild(novaTarefa);
        inputTarefa.value = "";
        mensagem.innerText = "Tarefa adicionada com sucesso!";
        mensagem.className = "text-success fw-bold";

    }

});