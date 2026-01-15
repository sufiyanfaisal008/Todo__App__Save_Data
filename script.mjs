function Add_Todos_output() {
    let local_storage = localStorage.getItem("todos");

    let all_todos = local_storage ? JSON.parse(local_storage) : [];

    console.log(all_todos);
    let output = document.querySelector(".output");

    output.innerHTML = "";

    for (let i = 0; i < all_todos.length; i++) {
       console.log(all_todos[i]);
       output.innerHTML += `<ul>
       <li>${all_todos[i]}
       <button class=" delete-button" onclick="Delete_Todo(${i})">Delete</button>
       <button class=" edit-button" onclick="Edit_Todo(${i})">Edit</button>
       </li>
       </ul>`;

       
    }
}



function Create_Todo(event) {
    event.preventDefault();

    let userInput = document.querySelector("#todo-input");

    let local_storage = localStorage.getItem("todos");

    let todos_old_values = local_storage ? JSON.parse(local_storage) : [];

    let new_values = [userInput.value, ...todos_old_values];

    let array_stringify = JSON.stringify(new_values);

    localStorage.setItem("todos", array_stringify);

    userInput.value = "";

    Add_Todos_output();
}
Add_Todos_output();