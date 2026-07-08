let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task,index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <div>
                <strong>${task.name}</strong><br>
                Deadline: ${task.deadline}
            </div>

            <div>
                <button onclick="toggleTask(${index})">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        if(task.completed){
            li.classList.add("completed");
        }

        taskList.appendChild(li);
    });

    saveTasks();
}

function addTask() {

    const taskInput =
        document.getElementById("taskInput");

    const deadline =
        document.getElementById("deadline");

    if(taskInput.value.trim() === "") return;

    tasks.push({
        name: taskInput.value,
        deadline: deadline.value,
        completed: false
    });

    taskInput.value = "";
    deadline.value = "";

    renderTasks();
}

function toggleTask(index){

    tasks[index].completed =
        !tasks[index].completed;

    renderTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    renderTasks();
}

renderTasks();