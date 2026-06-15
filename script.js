const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add Task
addBtn.addEventListener("click", function(){

    let taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    let task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    showTasks();

    taskInput.value = "";
});


// Save to localStorage
function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Display Tasks
function showTasks(filter = "all"){

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(filter === "active"){
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if(filter === "completed"){
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(function(task){

        let li = document.createElement("li");

        let taskText = document.createElement("span");
        taskText.innerText = task.text;

        if(task.completed){
            taskText.classList.add("completed");
        }

        let buttonDiv = document.createElement("div");
        buttonDiv.classList.add("task-buttons");

        let completeBtn = document.createElement("button");
        completeBtn.innerText = "Done";

        completeBtn.onclick = function(){

            task.completed = !task.completed;

            saveTasks();
            showTasks(filter);
        };

        let editBtn = document.createElement("button");
        editBtn.innerText = "Edit";

        editBtn.onclick = function(){

            let newText = prompt("Edit Task", task.text);

            if(newText){
                task.text = newText;

                saveTasks();
                showTasks(filter);
            }
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";

        deleteBtn.onclick = function(){

            tasks = tasks.filter(function(item){
                return item.id !== task.id;
            });

            saveTasks();
            showTasks(filter);
        };

        buttonDiv.appendChild(completeBtn);
        buttonDiv.appendChild(editBtn);
        buttonDiv.appendChild(deleteBtn);

        li.appendChild(taskText);
        li.appendChild(buttonDiv);

        taskList.appendChild(li);
    });
}

showTasks();