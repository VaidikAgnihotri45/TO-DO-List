  
    const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");
    const searchInput = document.getElementById("searchInput");

    // Add task event
    addBtn.addEventListener("click", addTask);

    function addTask() {
      if (taskInput.value.trim() === "") return;

      // Create List Item
      let li = document.createElement("li");

      // Left side buttons
      let leftBtns = document.createElement("div");
      leftBtns.className = "left-buttons";

      // Edit Button
      let editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.className = "editBtn";
      editBtn.onclick = () => editTask(taskText);

      // Delete Button
      let deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "deleteBtn";
      deleteBtn.onclick = () => li.remove();

      leftBtns.appendChild(editBtn);
      leftBtns.appendChild(deleteBtn);

      // Task Text
      let taskText = document.createElement("span");
      taskText.textContent = taskInput.value;
      taskText.className = "task-text";

      // Checkbox
      let checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.onchange = () => {
        taskText.classList.toggle("completed", checkbox.checked);
      };

      // Append together
      li.appendChild(leftBtns);
      li.appendChild(taskText);
      li.appendChild(checkbox);

      taskList.appendChild(li);

      // Clear input box
      taskInput.value = "";
    }

    // Edit Task
    function editTask(taskText) {
      let newTask = prompt("Edit task:", taskText.textContent);
      if (newTask !== null && newTask.trim() !== "") {
        taskText.textContent = newTask.trim();
      }
    }

    // Search tasks
    searchInput.addEventListener("keyup", function() {
      let filter = searchInput.value.toLowerCase();
      let tasks = taskList.getElementsByTagName("li");

      for (let i of tasks) {
        let text = i.querySelector(".task-text").textContent.toLowerCase();
        i.style.display = text.includes(filter) ? "" : "none";
      }
    });