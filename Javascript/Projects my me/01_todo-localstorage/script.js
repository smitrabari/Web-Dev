document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input");
  const AddTaskbtn = document.getElementById("add-task-btn");
  const todolist = document.getElementById("todo-list");

  let Task = JSON.parse(localStorage.getItem("Task")) || [];

  Task.forEach((Task) => Render(Task));

  AddTaskbtn.addEventListener("click", () => {
    const taskText = todoInput.value.trim();

    if (taskText === "") return;

    const newTask = {
      id: Date.now(),
      Text: taskText,
      completed: false,
    };

    Task.push(newTask);
    todoInput.value = "";
    //   console.log(taskText);

    function savetask() {
      localStorage.setItem("Task", JSON.stringify(Task));
    }

    function Render(Task) {
      console.log(Task);
    }
  });
});
