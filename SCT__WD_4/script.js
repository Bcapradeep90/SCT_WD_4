
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showMessage(text, color = "green") {
    let messageBox = document.getElementById("message");
    messageBox.innerText = text;
    messageBox.style.color = color;
    messageBox.style.display = "block";
    setTimeout(() => messageBox.style.display = "none", 3000);
}

function renderTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let now = new Date();

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let taskText = document.createElement("span");
        taskText.innerHTML = `${task.text} <br><small>${task.dateTime}</small> <span class="label">${task.label}</span>`;
        if (task.completed) taskText.classList.add("completed");


        let reminderText = "";
        if (!task.completed && task.dateTime) {
            let taskTime = new Date(task.dateTime);
            let diff = (taskTime - now) / 60000; 
            if (diff > 0 && diff < 60) {
                reminderText = "<span class='reminder'>⚠ Task is coming soon!</span>";
            } else if (diff <= 0) {
                reminderText = "<span class='reminder'>⏰ Task is overdue!</span>";
            }
        }
        taskText.innerHTML += `<br>${reminderText}`;

        let actions = document.createElement("div");
        actions.className = "actions";

        let completeBtn = document.createElement("button");
        completeBtn.innerText = "✔";
        completeBtn.onclick = () => toggleComplete(index);

        let editBtn = document.createElement("button");
        editBtn.innerText = "✎";
        editBtn.onclick = () => editTask(index);

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "🗑";
        deleteBtn.onclick = () => deleteTask(index);

        actions.appendChild(completeBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(taskText);
        li.appendChild(actions);
        taskList.appendChild(li);
    });
}

function addTask() {
    let taskInput = document.getElementById("taskInput").value.trim();
    let taskDateTime = document.getElementById("taskDateTime").value;
    let taskLabel = document.getElementById("taskLabel").value;

    if (taskInput === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({ text: taskInput, dateTime: taskDateTime, label: taskLabel, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDateTime").value = "";

    renderTasks();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    if (tasks[index].completed) {
        showMessage(" Task Completed!", "green");
    }
}

function editTask(index) {
    let newTask = prompt("Edit task:", tasks[index].text);
    if (newTask !== null && newTask.trim() !== "") {
        tasks[index].text = newTask.trim();
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}


renderTasks();
setInterval(renderTasks, 60000);
