//Selectors
// const form = document.querySelector("form");
const inputForm = document.querySelector("#ourInput");
const button = document.querySelector("#formBtn");
const divToDoList = document.querySelector(".todo-list");

const todos = [];
let editIndex = null;

// display (read)
function displayToDos() {
    clearToDo();
    if (todos.length > 0) {
        todos.forEach((todo, index) => {
            divToDoList.innerHTML += `
        <div class="todo-item">
            <p>${index + 1}- ${todo}</p>
            <div class="btns">
                <button class="edit-btn" onclick="passValueToInput(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteToDo(${index})">
                    Delete
                </button>
            </div>
        </div>`;
        });
    }

}

// create element
function createElement() {
    if (inputForm.value.trim() !== "") {
        todos.push(inputForm.value);
    }
}

// clear todo list from screen
function clearToDo() {
    divToDoList.innerHTML = "";
}

// delete todo element
function deleteToDo(index) {
    // confirm
    const result = confirm("are you sure for delete this element")
    if (result === true) {
        todos.splice(index, 1);
        displayToDos();
    }else{
        displayToDos();
    }

}

function passValueToInput(index) {
    //    todos.splice(index , 1 ,)
    inputForm.value = todos[index]
    button.textContent = "Update"
    editIndex = index;
}

function updateToDo() {
    todos.splice(editIndex, 1, inputForm.value);
    button.textContent = "Add"
    editIndex = null
    displayToDos();
}

button.addEventListener("click", (event) => {
    event.preventDefault();

    if (button.textContent === "Add") {
        createElement();
    } else {
        updateToDo()
    }

    inputForm.value = "";

    displayToDos();
});

