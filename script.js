const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalEl = document.getElementById("total");
const completedEl = document.getElementById("completed");
const remainingEl = document.getElementById("remaining");

// Adds a new task to the list
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        taskInput.focus();
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeBtn = document.createElement("button");
    completeBtn.className = "complete-btn";
    completeBtn.textContent = "Complete";
    completeBtn.addEventListener("click", function () {
        li.classList.toggle("completed");
        completeBtn.textContent = li.classList.contains("completed")
            ? "Undo"
            : "Complete";
        updateStats();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateStats();
    });

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);
    taskList.appendChild(li);

    taskInput.value = "";
    taskInput.focus();

    updateStats();
}

// Recalculates and displays total, completed, and remaining task counts
function updateStats() {
    const allTasks = taskList.querySelectorAll("li");
    const completedTasks = taskList.querySelectorAll("li.completed");

    const total = allTasks.length;
    const completed = completedTasks.length;
    const remaining = total - completed;

    totalEl.textContent = total;
    completedEl.textContent = completed;
    remainingEl.textContent = remaining;
}

addBtn.addEventListener("click", addTask);

// Allow adding a task by pressing Enter in the input field
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Initialize stats on page load
updateStats();