let storedData = localStorage.getItem("todoList");
let todoList = [];
if (storedData) {
  todoList = JSON.parse(storedData);
}

let todoInputEl = document.getElementById("todoInput");
let addBtnEl = document.getElementById("addBtn");
let todoContainerEl = document.getElementById("todoContainer");
let resetBtnEl = document.getElementById("resetBtn");

function addElement() {
  todoContainerEl.innerHTML = "";
  for (let i = 0; i < todoList.length; i++) {
    let task = todoList[i].task;
    let isChecked = todoList[i].checked;
    let todoItem = document.createElement("li");
    todoItem.classList.add("todo-item");
    todoItem.id = "todo" + (i + 1);
    todoContainerEl.appendChild(todoItem);

    let checkBoxContainerEl = document.createElement("div");
    checkBoxContainerEl.classList.add("checkbox-container");

    todoItem.appendChild(checkBoxContainerEl);

    let checkBoxEl = document.createElement("input");
    checkBoxEl.type = "checkbox";
    checkBoxEl.classList.add("checkbox");
    checkBoxEl.checked = isChecked;
    checkBoxEl.id = "checkbox" + (i + 1);

    checkBoxContainerEl.appendChild(checkBoxEl);

    let taskEl = document.createElement("span");
    taskEl.textContent = task;
    taskEl.classList.add("task");
    if (isChecked) {
      taskEl.classList.toggle("task-completed");
    }

    checkBoxContainerEl.appendChild(taskEl);

    checkBoxEl.addEventListener("change", () => {
      taskEl.classList.toggle("task-completed");
      let checked = !todoList[i].checked;
      //console.log(checked);
      todoList[i] = { task: task, checked: checked };
      let todoListJson = JSON.stringify(todoList);
      localStorage.setItem("todoList", todoListJson);
    });

    let deleteBtnEl = document.createElement("button");
    todoItem.appendChild(deleteBtnEl);
    deleteBtnEl.id = "deletebtn" + (i + 1);
    deleteBtnEl.classList.add("delete-btn");

    let dleteIconEl = document.createElement("img");
    deleteBtnEl.appendChild(dleteIconEl);
    dleteIconEl.src = "./icons/Delete.svg";

    deleteBtnEl.addEventListener("click", () => {
      todoContainerEl.removeChild(todoItem);
      let filteredTodo = todoList.filter((arr, index) => {
        return i !== index;
      });
      todoList = filteredTodo;
      let todoListJson = JSON.stringify(todoList);
      localStorage.setItem("todoList", todoListJson);
    });
  }
}

addBtnEl.addEventListener("click", function () {
  let i = todoList.length;
  let text = todoInputEl.value;
  todoInputEl.value = "";
  if (text === "") {
    alert("Please enter task");
  } else {
    (todoList[i] = { task: text, checked: false }), addElement();
    let todoListJson = JSON.stringify(todoList);
    localStorage.setItem("todoList", todoListJson);
  }
});

resetBtnEl.addEventListener("click", () => {
  todoList = [];
  let todoListJson = JSON.stringify(todoList);
  localStorage.setItem("todoList", todoListJson);
  addElement();
});

addElement();
