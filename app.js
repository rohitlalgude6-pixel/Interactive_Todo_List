let tasks = [];
let currentFilter = "all";

const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");
const clearButton = document.getElementById("clear");

// Load tasks from LocalStorage
function load() {
    try {
        return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch (error) {
        return [];
    }
}

// Save tasks in LocalStorage
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function render() {
    list.innerHTML = "";

    const filteredTasks = tasks.filter(function(task) {
        if (currentFilter === "active") return !task.done;
        if (currentFilter === "done") return task.done;
        return true;
    });

    filteredTasks.forEach(function(task) {
        const li = document.createElement("li");

        li.dataset.id = task.id;
        li.className = task.done ? "done" : "";

        const label = document.createElement("span");
        label.textContent = task.text;

        const toggle = document.createElement("button");
        toggle.textContent = task.done ? "Undo" : "Done";
        toggle.dataset.action = "toggle";

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.dataset.action = "delete";

        li.append(label, toggle, del);
        list.append(li);
    });

    const remaining = tasks.filter(function(task) {
        return !task.done;
    }).length;

    count.textContent = remaining + " left";
}

// Add new task
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const text = input.value.trim();

    if (!text) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    input.value = "";

    save();
    render();
});

// Complete or delete task
list.addEventListener("click", function(e) {
    const action = e.target.dataset.action;

    if (!action) return;

    const li = e.target.closest("li");
    const id = Number(li.dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });
    }

    if (action === "toggle") {
        tasks.forEach(function(task) {
            if (task.id === id) {
                task.done = !task.done;
            }
        });
    }

    save();
    render();
});

// Filter tasks
document.querySelector(".filters").addEventListener("click", function(e) {
    const filter = e.target.dataset.filter;

    if (!filter) return;

    currentFilter = filter;
    render();
});

// Clear completed tasks
clearButton.addEventListener("click", function() {
    tasks = tasks.filter(function(task) {
        return !task.done;
    });

    save();
    render();
});

// Start application
tasks = load();
render();