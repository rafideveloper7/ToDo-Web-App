// app.js
import { renderData } from "./rander_data.js";
import { addNewTodo } from "./adding_new_data.js";
import { attachButtonFunctions } from "./functions.js";

const input = document.querySelector("#todoInput");
const addButton = document.querySelector("#addBtn");
const todoList = document.querySelector("#todo-ol");

