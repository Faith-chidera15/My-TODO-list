"use strict";
const userTodoinput = document.querySelector(".todo-input");
const form = document.querySelector(".input-section");
const todoul = document.querySelector(".todo-list");
const errorSpan = document.querySelector(".error");
const filters = document.querySelector(".filters");
const filterBtnsAll = document.querySelectorAll(".filter-btn");
const activeCount = document.getElementById("activeCount");
const completedCount = document.getElementById("completedCount");
console.log(filterBtnsAll, activeCount, completedCount);

console.log(userTodoinput, form, todoul);

function returntodo(e) {
  e.preventDefault();
  console.log(e);
  const userschedule = userTodoinput.value;
  console.log(userschedule);

  if (userschedule === "") {
    errorSpan.textContent = "Error: Task is Empty";
    errorSpan.classList.add("active");
    return;
  }
  errorSpan.classList.remove("active");
  const genLi = document.createElement("li");
  const liInput = document.createElement("input");
  const liSpan = document.createElement("span");
  const lidiv = document.createElement("div");
  const editbtn = document.createElement("button");
  const delbtn = document.createElement("button");
  console.log(genLi, liInput, liSpan, lidiv, editbtn, delbtn);

  genLi.setAttribute("class", "todo-item");
  liInput.setAttribute("type", "checkbox");
  liInput.setAttribute("class", "todo-checkbox");
  liInput.setAttribute("aria-label", "completed toggle");
  liSpan.setAttribute("class", "todo-text");
  lidiv.setAttribute("class", "todo-actions");
  editbtn.setAttribute("class", "edit-btn");
  editbtn.setAttribute("title", "Edit");
  delbtn.setAttribute("class", "delete-btn");
  delbtn.setAttribute("title", "Delete");

  liSpan.textContent = userschedule;
  editbtn.textContent = "✏️";
  delbtn.textContent = "🗑️";

  genLi.appendChild(liInput);
  genLi.appendChild(liSpan);
  lidiv.appendChild(editbtn);
  lidiv.appendChild(delbtn);
  genLi.appendChild(lidiv);
  todoul.appendChild(genLi);

  userTodoinput.value = "";

  function deLete() {
    todoul.removeChild(genLi);
  }

  function eDit() {
    const editInput = document.createElement("input");
    const savebtn = document.createElement("button");
    const cancelEdit = document.createElement("button");
    const editWrapper = document.createElement("span");

    editInput.setAttribute("type", "text");
    editInput.setAttribute("class", "edit-input");
    savebtn.setAttribute("class", "save-btn");
    cancelEdit.setAttribute("class", "cancel-edit");
    editWrapper.setAttribute("class", "edit-wrapper");

    editInput.value = liSpan.textContent;
    savebtn.textContent = "✔";
    cancelEdit.textContent = "x";

    editWrapper.appendChild(editInput);
    editWrapper.appendChild(savebtn);
    editWrapper.appendChild(cancelEdit);

    liSpan.replaceWith(editWrapper);
    editInput.focus();
    editInput.select();

    function EditCancel() {
      editWrapper.replaceWith(liSpan);
    }

    function saveHandle() {
      const editValue = editInput.value;
      liSpan.textContent = editValue;
      editWrapper.replaceWith(liSpan);
    }

    cancelEdit.addEventListener("click", EditCancel);
    savebtn.addEventListener("click", saveHandle);
  }
  function handleCompleted() {
    genLi.classList.toggle("completed");
    countAll();
  }
  liInput.addEventListener("change", handleCompleted);
  delbtn.addEventListener("click", deLete);
  editbtn.addEventListener("click", eDit);

  countAll();
}
form.addEventListener("submit", returntodo);
//filters part
console.log(filterBtnsAll.length);

for (let a = 0; a < filterBtnsAll.length; a++) {
  const filterbtn = filterBtnsAll[a];
  console.log(filterbtn);

  function updateFilters() {
    const typeofFilter = filterbtn.dataset.filter;
    console.log(typeofFilter);

    if (typeofFilter === "all") {
      filterbtn.classList.add("active");
      filterBtnsAll[1].classList.remove("active");
      filterBtnsAll[2].classList.remove("active");
    } else if (typeofFilter === "active") {
      filterbtn.classList.add("active");
      filterBtnsAll[0].classList.remove("active");
      filterBtnsAll[2].classList.remove("active");
    } else {
      filterbtn.classList.add("active");
      filterBtnsAll[0].classList.remove("active");
      filterBtnsAll[1].classList.remove("active");
    }
    handleFilter(typeofFilter);
  }
  filterbtn.addEventListener("click", updateFilters);
}

function handleFilter(typeofFilter) {
  console.log({ typeofFilter });
  const allList = document.querySelectorAll(".todo-item");
  console.log(allList);

  for (let i = 0; i < allList.length; i++) {
    const todo = allList[i];

    const isCompleted = todo.classList.contains("completed");
    console.log(isCompleted);

    todo.style.display = "";

    if (typeofFilter === "active") {
      if (!isCompleted) {
        todo.style.display = "";
      } else {
        todo.style.display = "none";
      }
    }

    if (typeofFilter === "completed") {
      if (isCompleted) {
        todo.style.display = "";
      } else {
        todo.style.display = "none";
      }
    }
  }
}

function countAll() {
  const todoActive = todoul.querySelectorAll(".todo-item");
  console.log({ todoActive });
  const todoCompleted = todoul.querySelectorAll(".completed");

  const totaltodos = todoActive.length;
  const completedTodos = todoCompleted.length;
  const activeTodos = totaltodos - completedTodos;
  console.log({ totaltodos, completedTodos, activeTodos });

  activeCount.textContent = activeTodos;
  completedCount.textContent = completedTodos;
}
