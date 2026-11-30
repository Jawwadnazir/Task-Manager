const add_task_btn = document.querySelector(".add_task_btn");
const add_task = document.querySelector(".add_task");
const input_form = document.querySelector(".input_form");
const cancel_btn = document.querySelector(".cancel_btn");
const submit_btn = document.querySelector(".submit_btn");
const tasks_list = document.querySelector(".tasks_list");
const total_tasks_count = document.querySelector(".total_tasks_count");
// const completed_tasks_count = document.querySelector(".completed_tasks_count");
const in_progress_tasks_count = document.querySelector(
  ".in_progress_tasks_count",
);
const priority = document.querySelector("#status");

const totalTasks = [];
let taskState = {};

function createTaskHtml(task) {
  const createdElement = document.createElement("div");
  createdElement.classList.add("task");
  createdElement.innerHTML = `
          <h2 class="task_head">${task.task_title_input}</h2>
          <p class="description">${task.task_description_input}</p>
          <div class="meta_info">
            <span class="priority">${task.task_select_priority}</span>
            <span class="date">${task.task_due_date}</span>
          </div>`;

  return createdElement;
}

function renderTasks() {
  tasks_list.innerHTML = "";
  if (priority.value == "") {
    totalTasks.map((task) => {
      const taskHtml = createTaskHtml(task);
      tasks_list.append(taskHtml);
    });
  }
}

function renderStats() {
  total_tasks_count.innerHTML = totalTasks.length;
  completed_tasks_count.innerHTML = totalTasks.filter((task) => {
    return task.task_status == "completed";
  });
  in_progress_tasks_count.innerHTML = totalTasks.filter((task) => {
    return task.task_status == "pending";
  }).length;
}

function render() {
  renderTasks();
  renderStats();
}

function handleInputForm(e) {
  const { name, value } = e.target;
  taskState[name] = value;
}

function handleAddTaskBtn(e) {
  e.stopPropagation();

  if (add_task.style.display == "flex") {
    add_task.style.display = "";
  } else {
    add_task.style.display = "flex";
  }
}

function handleSubmit() {
  taskState = { ...taskState, task_status: "pending" };
  totalTasks.push(taskState);
  add_task.style.display = "";
  render();
  taskState = {};
  input_form.reset();
}

// ----------------------
// Event Listeners
// ----------------------
// ------------------------------------------------------

input_form.addEventListener("change", handleInputForm);

// ------------------------------------------------------

add_task_btn.addEventListener("click", handleAddTaskBtn);

// ------------------------------------------------------

cancel_btn.addEventListener("click", (e) => {
  add_task.style.display = "";
});

// ------------------------------------------------------
submit_btn.addEventListener("click", handleSubmit);
