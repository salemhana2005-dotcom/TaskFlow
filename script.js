
"use strict";

/* =========================
   1. DATA AND LOCAL STORAGE
========================= */

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* =========================
   2. ADD TASK
========================= */

document.getElementById("taskForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("taskInput").value.trim();
    const priority = document.getElementById("priorityInput").value;

    if (title === "") return;

    tasks = TaskManager.addTask(tasks, title, priority);

    document.getElementById("taskInput").value = "";

    saveTasks();
    displayTasks();
});

/* =========================
   3. DISPLAY TASKS
========================= */

function displayTasks() {
    const list = document.getElementById("taskList");
    const search = document.getElementById("searchInput").value.toLowerCase();
    const filter = document.getElementById("statusFilter").value;

    list.innerHTML = "";

    const filtered = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(search);

        const matchesStatus =
            filter === "all" ||
            (filter === "active" && !task.completed) ||
            (filter === "completed" && task.completed);

        return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
        list.innerHTML = "<p>No tasks found.</p>";
    }

    filtered.forEach(task => {
        const div = document.createElement("div");
        div.className = "task";

        const title = document.createElement("span");
        title.className = "task-title";
        title.textContent = task.title;

        if (task.completed) {
            title.classList.add("done");
        }

        const priority = document.createElement("small");
        priority.className = "priority";
        priority.textContent = task.priority;

        const actions = document.createElement("div");
        actions.className = "actions";

        const completeBtn = document.createElement("button");
        completeBtn.className = "complete";
        completeBtn.textContent = task.completed ? "Undo" : "Done";
        completeBtn.onclick = () => toggleTask(task.id);

        const editBtn = document.createElement("button");
        editBtn.className = "edit";
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editTask(task.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete";
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTask(task.id);

        actions.append(completeBtn, editBtn, deleteBtn);
        div.append(title, priority, actions);
        list.appendChild(div);
    });

    updateStatistics();
}

/* =========================
   4. EDIT TASK
========================= */

function editTask(id) {
    const task = tasks.find(t => t.id === id);

    if (!task) return;

    const newTitle = prompt("Edit task:", task.title);

    if (newTitle !== null && newTitle.trim() !== "") {
        tasks = TaskManager.updateTask(tasks, id, newTitle);

        saveTasks();
        displayTasks();
    }
}

/* =========================
   5. DELETE TASK
========================= */

function deleteTask(id) {
    if (confirm("Delete this task?")) {
        tasks = TaskManager.deleteTask(tasks, id);

        saveTasks();
        displayTasks();
    }
}

/* =========================
   6. COMPLETE TASK
========================= */

function toggleTask(id) {
    tasks = TaskManager.toggleTask(tasks, id);

    saveTasks();
    displayTasks();
}

/* =========================
   7. SEARCH AND FILTER
========================= */

document.getElementById("searchInput")
    .addEventListener("input", displayTasks);

document.getElementById("statusFilter")
    .addEventListener("change", displayTasks);

/* =========================
   8. STATISTICS
========================= */

function updateStatistics() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    document.getElementById("total").textContent = total;
    document.getElementById("completed").textContent = completed;
    document.getElementById("pending").textContent = pending;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("percent").textContent = percentage + "%";
    document.getElementById("progressFill").style.width = percentage + "%";
}

/* =========================
   9. INITIAL DISPLAY
========================= */

displayTasks();
