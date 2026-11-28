const add_task_btn = document.querySelector(".add_task_btn");
const add_task = document.querySelector(".add_task");
const input_form = document.querySelector(".input_form");
const cancel_btn = document.querySelector(".cancel_btn");
const submit_btn = document.querySelector(".submit_btn");

const totalTasks = [];
const taskState = {};

function handleInputForm(e) {
  console.dir(e.target);
  const { name, value } = e.target;
  taskState[name] = value;
}

function handleAddTaskBtn(e) {
  e.stopPropagation();
  console.dir(e.target);

  if (add_task.style.display == "flex") {
    add_task.style.display = "";
  } else {
    add_task.style.display = "flex";
  }
}

function handleSubmit(){
    console.log("submitted");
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
submit_btn.addEventListener('click',handleSubmit);