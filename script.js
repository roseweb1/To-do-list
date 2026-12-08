const taskInput =
document.getElementById("task-input");
const addButton =
document.getElementById("add-task");
const taskList =
document.getElementById("task-list");
const completedCount=
document.getElementById("completed-count");
const totalCount =
document.getElementById("total-count");
const toggleTasks =
document.getElementById("toggle-tasks");
const taskPanel =
document.getElementById("task-panel");
const filterMenu =
document.getElementById("filter-menu");
const filterAll = 
document.getElementById("filter-all");
const filterCompleted = 
document.getElementById("filter-completed");
const filterPending = 
document.getElementById("filter-pending");
const remainingTasks =
document.getElementById("remaining-tasks");


let currentFilter = "all"
let tasks =[
    {
   Text:"Go make my hair on saturday",
   completed: false     
    },
    {
Text:"Go shopping for Christmas Day",
   completed: false    

    },
    {
       Text:"Decorate the house for Christmas",
   completed: true     
    }
];
//Retrieve saved tasks
let savedTasks =
 localStorage.getItem("tasks");
 if (savedTasks !==null){
    tasks = JSON.parse(savedTasks);
 }

function saveTasks() {
let tasksJSON =JSON.stringify(tasks);
localStorage.setItem("tasks",tasksJSON);
}

function addTask() {
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }
    let task = {
        Text: taskText,
        completed: false
    };
   tasks.push(task);
saveTasks();
   taskInput.value = "";

   displayTasks();
}
function displayTasks() {
    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(function(task) {
            return task.completed === true;
        });
    }

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(function(task) {
            return task.completed === false;
        });
    }

    taskList.innerHTML = "";

    filteredTasks.forEach(function(task) {
        let li = document.createElement("li");

        let taskText = document.createElement("span");
        taskText.textContent = task.Text;
        li.appendChild(taskText);

        taskText.addEventListener("click", function() {
            let editInput = document.createElement("input");
            editInput.value = task.Text;

            li.replaceChild(editInput, taskText);
            editInput.focus();

            editInput.addEventListener("keydown", function(event) {
                if (event.key === "Enter") {
                    task.Text = editInput.value.trim();
                    saveTasks();
                    displayTasks();
                }
            });
        });

        if (task.completed) {
            taskText.classList.add("completed");
        }

        let completeButton = document.createElement("button");
        completeButton.textContent = "Complete";
        completeButton.classList.add("complete-btn");
        li.appendChild(completeButton);

        completeButton.addEventListener("click", function() {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");
        li.appendChild(deleteButton);
deleteButton.addEventListener("click", function() {

    let confirmDelete = confirm("Are you sure you want to delete this task?");

    if (confirmDelete) {
        tasks.splice(tasks.indexOf(task), 1);
        saveTasks();
        displayTasks();
    }

});

        taskList.appendChild(li);
    });

    updateStats();
}
function updateStats(){
    let completed = tasks.filter(function(task){
        return task.completed;
    }).length;
     let total = tasks.length;
    let remaining = total - completed;
   
    completedCount.textContent = completed;
    totalCount.textContent = total;
    remainingTasks.textContent = "You have "+
    remaining + " tasks remaining. ";
}
addButton.addEventListener("click",addTask);
displayTasks();
toggleTasks.addEventListener("click",function() {
    taskPanel.hidden = true;
   filterMenu.hidden = !filterMenu.hidden;
});
 filterAll.addEventListener("click",function(){
      currentFilter = "all";
      displayTasks();  
      taskPanel.hidden = false;
      filterMenu.hidden = true;
    });
  filterCompleted.addEventListener("click",function(){
 currentFilter = "completed";
      displayTasks(); 
       taskPanel.hidden = false;
      filterMenu.hidden = true;
  });
  filterPending.addEventListener("click",function(){
 currentFilter = "pending";
      displayTasks(); 
       taskPanel.hidden = false;
      filterMenu.hidden = true;
  });