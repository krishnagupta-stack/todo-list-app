const button = document.querySelector("#btn");
const input = document.querySelector("#task");
const List = document.querySelector("#List");
const count = document.querySelector("#count");
const completed = document.querySelector("#completed");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update counts
function updateCount() {
    count.innerText = tasks.length;
    completed.innerText = tasks.filter(task => task.completed).length;
}

// Render tasks
function renderTasks() {
    List.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const text = document.createElement("span");
        text.innerText = task.text;

        if (task.completed) {
            text.classList.add("completed");
        }

        // Complete Button
        const completeBtn = document.createElement("button");
        completeBtn.classList.add("completebtn");
        completeBtn.innerText = task.completed ? "Undo" : "Complete";

        completeBtn.addEventListener("click", function () {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.classList.add("deletebtn");

        deleteBtn.addEventListener("click", function () {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(text);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        List.appendChild(li);
    });

    updateCount();
}

// Add Task
button.addEventListener("click", function () {
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: task,
        completed: false
    });

    saveTasks();
    renderTasks();

    input.value = "";
});

// Enter key support
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        button.click();
    }
});

// Load tasks on refresh
renderTasks();