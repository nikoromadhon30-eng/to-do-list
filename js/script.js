const currentDate = document.getElementById("current-date");
const today = new Date();
const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
};
currentDate.textContent = today.toLocaleDateString("id-ID", options);

const addBtn = document.getElementById("add-btn");
const taskInput = document.getElementById("task-input");
const priority = document.getElementById("priority");
const todoList = document.getElementById("todo-list");
const doneList = document.getElementById("done-list");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTaskElement(taskData) {
    const task = document.createElement("div");
    task.classList.add("task");
    task.innerHTML = `
        <input type="checkbox" class="check-task" ${taskData.completed ? "checked" : ""}>
        <div>
            <p><strong>${taskData.text}</strong></p>
            <p>Prioritas: ${taskData.priority}</p>
            <p>Dibuat: ${taskData.date}</p>
        </div>
        <button class="delete-btn">Delete</button>
    `;
    const checkbox = task.querySelector(".check-task");
    const deleteBtn = task.querySelector(".delete-btn");
    if (taskData.completed) {
    doneList.appendChild(task);
    checkbox.disabled = true;
    } else {
    todoList.appendChild(task);
}

    checkbox.addEventListener("change", () => {
    taskData.completed = true;
    doneList.appendChild(task);
    checkbox.disabled = true;
    saveTasks();
});

    deleteBtn.addEventListener("click", () => {
        tasks = tasks.filter(t => t !== taskData);
        task.remove();
        saveTasks();
    });
}

addBtn.addEventListener("click", function () {
    const taskDate = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
});
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Masukan tugas terlebih dahulu");
        return;
    }
    const newTask = {
    text: taskText,
    priority: priority.value,
    date: taskDate,
    completed: false
};
tasks.push(newTask);
saveTasks();
createTaskElement(newTask);
taskInput.value = "";
priority.value = "Low";
});

const deleteAllBtn = document.getElementById("delete-all");
deleteAllBtn.addEventListener("click", function () {
    if (confirm("Yakin ingin menghapus semua tugas?")) {
        tasks = [];
        saveTasks();
        todoList.innerHTML = "";
        doneList.innerHTML = "";
    }
});

tasks.forEach(task => {
    createTaskElement(task);
});