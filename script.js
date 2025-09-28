document.addEventListener("DOMContentLoaded", loadTasks);
document.getElementById("clearAll").addEventListener("click", clearAllTasks);

function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskValue = taskInput.value.trim();

  if (taskValue === "") {
    alert("Please enter a task!");
    return;
  }

  createTaskElement(taskValue, false);
  saveTask(taskValue, false);

  taskInput.value = "";
}

function createTaskElement(taskValue, isCompleted) {
  let li = document.createElement("li");
  if (isCompleted) li.classList.add("completed");

  // Left side (checkbox + text)
  let taskLeft = document.createElement("div");
  taskLeft.className = "task-left";

  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = isCompleted;
  checkbox.onchange = function() {
    li.classList.toggle("completed");
    updateLocalStorage();
  };

  let taskText = document.createElement("span");
  taskText.textContent = taskValue;
  taskText.className = "task-text";

  taskLeft.appendChild(checkbox);
  taskLeft.appendChild(taskText);

  // Action buttons
  let actionDiv = document.createElement("div");
  actionDiv.className = "action-buttons";

  // Edit button
  let editBtn = document.createElement("button");
  editBtn.textContent = "✏️";
  editBtn.className = "edit-btn";
  editBtn.onclick = function(e) {
    e.stopPropagation();
    let newTask = prompt("Edit task:", taskText.textContent);
    if (newTask) {
      taskText.textContent = newTask;
      updateLocalStorage();
    }
  };

  // Delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = function(e) {
    e.stopPropagation();
    li.remove();
    updateLocalStorage();
  };

  actionDiv.appendChild(editBtn);
  actionDiv.appendChild(deleteBtn);

  li.appendChild(taskLeft);
  li.appendChild(actionDiv);

  document.getElementById("taskList").appendChild(li);
}

function saveTask(taskValue, isCompleted) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: taskValue, completed: isCompleted });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => createTaskElement(task.text, task.completed));
}

function updateLocalStorage() {
  let tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    let text = li.querySelector(".task-text").textContent;
    let completed = li.classList.contains("completed");
    tasks.push({ text, completed });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function clearAllTasks() {
  document.getElementById("taskList").innerHTML = "";
  localStorage.removeItem("tasks");
}
