var taskInput = document.getElementById("taskInput");
var addTaskBtn = document.getElementById("addTaskBtn");
var taskList = document.getElementById("taskList");


addTaskBtn.addEventListener("click", adicionarTarefa);

function adicionarTarefa (){
    var texto = taskInput.value.trim();

    if (texto != "") {
        var li = document.createElement("li");
        var btn = document.createElement("button");
        li.innerHTML = taskInput.value;
        btn.innerHTML = "&times;"
        li.appendChild(btn)
        taskList.appendChild(li);
        btn.addEventListener("click", deletarTarefa);
        salvarTarefas();
    } else{
        alert("Digite algo primeiro.");
    }

}

function deletarTarefa (){
    this.parentElement.remove();
    salvarTarefas();
}

function salvarTarefas (){
    localStorage.setItem("tarefas", taskList.innerHTML);
}

function carregarTarefas (){
    taskList.innerHTML = localStorage.getItem("tarefas");

    var btns = document.querySelectorAll("li button");

    btns.forEach(function(btn){
        btn.addEventListener("click", deletarTarefa);
    });
}

carregarTarefas();