function Delete_Todo(e) {
    e.preventDefault();
    let text = e.target.parentNode.querySelector("li").textContent;
    console.log(text);
    let local_storage = localStorage.getItem("todos");
    let convert_Array = JSON.parse(local_storage);
    let index_of_text = convert_Array.indexOf(text);
    convert_Array.splice(index_of_text, 1);

    let array_stringify = JSON.stringify(convert_Array);

    localStorage.setItem("todos", array_stringify);
    get_todos(e);

}

function Edit_Todo(e){
    e.preventDefault();
    let text = e.target.parentNode.querySelector("li").textContent;
    console.log(text);
    let local_storage = localStorage.getItem("todos");
    let convert_Array = JSON.parse(local_storage);
    let index_of_text = convert_Array.indexOf(text);
    let new_todo = prompt("Edit your todo:", text);
    convert_Array.splice(index_of_text, 1, new_todo);
    let array_stringify = JSON.stringify(convert_Array);
    localStorage.setItem("todos", array_stringify);
    get_todos(e);
}

function get_todos(event) {
    event?.preventDefault();

    let local_storage = localStorage.getItem("todos");

    let all_todos = local_storage ? JSON.parse(local_storage) : [];

    console.log(all_todos);
    let output = document.querySelector(".output");

    output.innerHTML = "";

    for (let i = 0; i < all_todos.length; i++) {
        console.log(all_todos[i]);
        output.innerHTML += `<ul>
        <li>${all_todos[i]}</li>
       <button class=" delete-button" onclick="Delete_Todo(event)">Delete</button>
       <button class=" edit-button" onclick="Edit_Todo(event)">Edit</button>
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

    get_todos(event);
}
get_todos();