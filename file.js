function updateDateTime() {
  const now = new Date();
  const datetimeDiv = document.getElementById("datetime");
  datetimeDiv.textContent = now.toLocaleString();
}

setInterval(updateDateTime, 1000);
updateDateTime();

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;

  const buttons = document.createElement("div");
  buttons.classList.add("task-buttons");

  const checkBtn = document.createElement("button");
  checkBtn.innerHTML = "✔️";
  checkBtn.onclick = () => {
    li.classList.toggle("completed");
  };

  const delBtn = document.createElement("button");
  delBtn.innerHTML = "❌";
  delBtn.onclick = () => {
    li.remove();
  };

  buttons.appendChild(checkBtn);
  buttons.appendChild(delBtn);

  li.appendChild(span);
  li.appendChild(buttons);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}

let tasksVisible = true;

function toggleTasks() {
  const taskList = document.getElementById("taskList");
  tasksVisible = !tasksVisible;
  taskList.style.display = tasksVisible ? "block" : "none";
}
function setTheme(theme) {
  document.body.className = theme;
  localStorage.setItem('todo-theme', theme);
}

// On page load, apply saved theme
window.onload = () => {
  const savedTheme = localStorage.getItem('todo-theme') || 'standard';
  setTheme(savedTheme);
};

