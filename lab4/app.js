"use strict";
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
addButton.addEventListener("click", function () {
    const taskName = taskInput.value.trim();
    if (taskName === "") {
        return;
    }
    const newTask = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    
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
const allButton = document.getElementById("allButton");
const activeButton = document.getElementById("activeButton");
const completedButton = document.getElementById("completedButton");
let currentFilter = "all";
function filterTasks() {
    const tasks = taskList.querySelectorAll("li");
    tasks.forEach(function (task) {
        const checkbox = task.querySelector("input");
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
