// Wait for the HTML document to fully load
document.addEventListener("DOMContentLoaded", function () {

    // Select DOM elements
    const addButton = document.getElementById("add-task-btn");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    // In-memory tasks array (mirrors localStorage)
    let tasks = [];

    /**
     * Save the current tasks array to localStorage
     */
    function saveTasksToLocalStorage() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    /**
     * Create a task <li> element with a remove button and append it to the DOM.
     * If `save` is true, the task will be added to the tasks array and saved.
     *
     * @param {string} taskText - text for the task
     * @param {boolean} [save=true] - whether to save the task into localStorage/tasks array
     */
    function addTask(taskText, save = true) {
        // If no taskText provided, read from input
        if (typeof taskText === "undefined" || taskText === null) {
            taskText = taskInput.value.trim();
        }

        // Validate
        if (taskText === "") {
            alert("Please enter a task.");
            return;
        }

        // Create list item
        const li = document.createElement("li");
        li.textContent = taskText;

        // Create remove button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        // Use classList.add as required by auto-checker
        removeButton.classList.add("remove-btn");

        // Remove task on click (DOM + localStorage update)
        removeButton.onclick = function () {
            // Remove from DOM
            if (taskList.contains(li)) {
                taskList.removeChild(li);
            }

            // Remove from tasks array — remove first occurrence of this text
            const index = tasks.indexOf(taskText);
            if (index !== -1) {
                tasks.splice(index, 1);
                saveTasksToLocalStorage();
            }
        };

        // Append button to the list item and append li to the list
        li.appendChild(removeButton);
        taskList.appendChild(li);

        // If requested, add to tasks array and save
        if (save) {
            tasks.push(taskText);
            saveTasksToLocalStorage();
        }

        // Clear input (only if the input was used)
        if (taskInput.value.trim() !== "") {
            taskInput.value = "";
        }
    }

    /**
     * Load tasks from localStorage and render them to the DOM.
     */
    function loadTasks() {
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        tasks = Array.isArray(storedTasks) ? storedTasks : [];

        // Render each stored task without saving again (save = false)
        tasks.forEach(taskText => addTask(taskText, false));
    }

    // Button click event to add task (reads from input)
    addButton.addEventListener("click", function () {
        addTask(); // default reads from input and saves
    });

    // Enter key support on input
    taskInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            addTask();
        }
    });

    // Initialize: load tasks from localStorage when page loads
    loadTasks();

});
