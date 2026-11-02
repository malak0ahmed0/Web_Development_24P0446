
const taskInput = document.getElementById("taskInput") as HTMLInputElement;
const addButton = document.getElementById("addButton") as HTMLButtonElement;
const taskList = document.getElementById("taskList") as HTMLUListElement;

addButton.addEventListener("click", function () {
const taskName = taskInput.value.trim();
if (taskName === "") {
    return;
}

const newTask = document.createElement("li");
const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
        taskText.style.textDecoration = "line-through";
    } else {
        taskText.style.textDecoration = "none";
    }
});
const taskText = document.createElement("span");
taskText.textContent = taskName;
const deleteButton = document.createElement("button");
deleteButton.textContent = "delete";
deleteButton.addEventListener("click", function () {
    newTask.remove();
});
newTask.appendChild(checkbox);
newTask.appendChild(taskText);
newTask.appendChild(deleteButton);
taskList.appendChild(newTask);
taskInput.value = "";
});

const allButton = document.getElementById("allButton") as HTMLButtonElement;
const activeButton = document.getElementById("activeButton") as HTMLButtonElement;
const completedButton = document.getElementById("completedButton") as HTMLButtonElement;
let currentFilter = "all";
function filterTasks() {
    const tasks = taskList.querySelectorAll("li");
    tasks.forEach(function (task) {
        const checkbox = task.querySelector("input") as HTMLInputElement;
        if (currentFilter === "all") {
            task.style.display = "flex";
        } 
        else if (currentFilter === "active") {
            task.style.display = checkbox.checked ? "none" : "flex";
        } 
        else if (currentFilter === "completed") {
            task.style.display = checkbox.checked ? "flex" : "none";
        }
    });
}
allButton.addEventListener("click", function () {
    currentFilter = "all";
    filterTasks();
});

activeButton.addEventListener("click", function () {
    currentFilter = "active";
    filterTasks();
});

completedButton.addEventListener("click", function () {
    currentFilter = "completed";
    filterTasks();
});
