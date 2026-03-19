let inputTarefa = document.querySelector("#inputTarefa");
let btnAdicionar = document.querySelector("#btnAdicionar");
let listaTarefas = document.querySelector("#listaTarefas");

btnAdicionar.addEventListener("click", () => {

    let tarefa = inputTarefa.value;
    if (tarefa === "") {
        return; 
    }
    let novaTarefa = document.createElement("li");
    novaTarefa.className = "list-group-item d-flex justify-content-between align-items-center";
    novaTarefa.innerText = tarefa;
    let btnRemover = document.createElement("button");
    btnRemover.innerText = "Remover";
    btnRemover.className = "btn btn-danger btn-sm";
    btnRemover.addEventListener("click", () => {
        novaTarefa.remove();

    });

    novaTarefa.appendChild(btnRemover);
    listaTarefas.appendChild(novaTarefa);
    inputTarefa.value = "";

});