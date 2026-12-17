const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");
const filterSelect = document.getElementById("filter");
const message = document.getElementById("message");

let tasks = [];

async function loadTasks() {
  try {
    const response = await fetch("/api/tasks");
    if (!response.ok) throw new Error("Could not load tasks");
    tasks = await response.json();
    showTasks();
    updateSummary();
  } catch (error) {
    message.textContent = "Could not connect to the API. Check that the app is running.";
    message.style.color = "#b43d3d";
  }
}

function updateSummary() {
  document.getElementById("total-count").textContent = tasks.length;
  document.getElementById("doing-count").textContent = tasks.filter(task => task.status === "doing").length;
  document.getElementById("done-count").textContent = tasks.filter(task => task.status === "done").length;
}

function showTasks() {
  const filter = filterSelect.value;
  const visibleTasks = filter === "all" ? tasks : tasks.filter(task => task.status === filter);
  taskList.innerHTML = "";

  if (visibleTasks.length === 0) {
    taskList.innerHTML = '<div class="empty">No tasks here yet. Add one above to get started.</div>';
    return;
  }

  visibleTasks.forEach(task => {
    const card = document.createElement("article");
    card.className = "task-card";

    const info = document.createElement("div");
    info.className = "task-info";
    const title = document.createElement("h3");
    title.textContent = task.title;
    const description = document.createElement("p");
    description.textContent = task.description || "No description";
    info.append(title, description);

    const actions = document.createElement("div");
    actions.className = "task-actions";
    const status = document.createElement("select");
    status.setAttribute("aria-label", `Status for ${task.title}`);
    [["todo", "To do"], ["doing", "In progress"], ["done", "Completed"]].forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      status.appendChild(option);
    });
    status.value = task.status;
    status.addEventListener("change", () => updateTask(task, status.value));

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteTask(task.id));
    actions.append(status, deleteButton);
    card.append(info, actions);
    taskList.appendChild(card);
  });
}

taskForm.addEventListener("submit", async event => {
  event.preventDefault();
  const formData = new FormData(taskForm);
  const newTask = {
    title: formData.get("title").trim(),
    description: formData.get("description").trim(),
    status: "todo"
  };

  try {
    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTask)
    });
    if (!response.ok) throw new Error("Could not add task");
    taskForm.reset();
    message.textContent = "Task added.";
    message.style.color = "#247447";
    await loadTasks();
  } catch (error) {
    message.textContent = "Could not add the task. Please try again.";
    message.style.color = "#b43d3d";
  }
});

async function updateTask(task, status) {
  const response = await fetch(`/api/tasks/${task.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: task.title, description: task.description, status })
  });
  if (response.ok) loadTasks();
}

async function deleteTask(id) {
  if (!confirm("Delete this task?")) return;
  const response = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  if (response.ok) loadTasks();
}

filterSelect.addEventListener("change", showTasks);
loadTasks();
