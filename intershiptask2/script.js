let tasks = [];

document.addEventListener("DOMContentLoaded", () => {
  const storedTasks = JSON.parse(localStorage.getItem("tasks"));
  if (storedTasks) {
    tasks = storedTasks;
    updateTasksList();
    updateStats();
  }
});

const saveTask = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const addTask = () => {
  const taskInput = document.getElementById("taskInput");
  const text = taskInput.value.trim();
  if (text) {
    const now = new Date();
    const timestamp = now.toLocaleString();
    tasks.push({ text: text, completed: false, createdAt: timestamp });
    taskInput.value = "";
    updateTasksList();
    updateStats();
    saveTask();
  }
};

const toggleTaskComplete = (index) => {
  tasks[index].completed = !tasks[index].completed;
  updateTasksList();
  updateStats();
  saveTask();
};

const deleteTask = (index) => {
  tasks.splice(index, 1);
  updateTasksList();
  updateStats();
  saveTask();
};

const editTask = (index) => {
  const taskInput = document.getElementById("taskInput");
  taskInput.value = tasks[index].text;
  tasks.splice(index, 1);
  updateTasksList();
  updateStats();
  saveTask();
};

const updateStats = () => {
  const completeTasks = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks === 0 ? 0 : (completeTasks / totalTasks) * 100;
  const progressbar = document.getElementById("progress");
  progressbar.style.width = `${progress}%`;
  document.getElementById("numbers").innerText = `${completeTasks}/${totalTasks}`;

  const body = document.body;
  if (totalTasks > 0 && completeTasks === totalTasks) {
    body.classList.add("victory");
  } else {
    body.classList.remove("victory");
  }
};

const updateTasksList = () => {
  const taskList = document.querySelector(".task-list");
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const listItem = document.createElement("li");
    listItem.innerHTML = `
      <div class="taskItem">
        <div class="task ${task.completed ? 'completed' : ''}">
          <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""}/>
          <div>
            <p>${task.text}</p>
            <small class="timestamp">🕒 ${task.createdAt}</small>
          </div>
        </div>
        <div class="icons">
          <img src="https://img.icons8.com/ios7/512/plus.png" onclick="editTask(${index})" title="Edit Task"/>
          <img src="https://cdn-icons-png.flaticon.com/512/484/484662.png" onclick="deleteTask(${index})" title="Delete Task"/>
        </div>
      </div>
    `;
    listItem.querySelector("input[type=checkbox]").addEventListener("change", () =>
      toggleTaskComplete(index)
    );
    taskList.appendChild(listItem);
  });
};

document.getElementById("newTask").addEventListener("click", function (e) {
  e.preventDefault();
  addTask();
});
