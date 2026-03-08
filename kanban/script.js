let draggedTask = null;

function allowDrop(e){
e.preventDefault();
}

function drag(e){
draggedTask = e.target;
}

function drop(e){
e.preventDefault();

const list = e.target.closest(".task-list");
if(list && draggedTask){
list.appendChild(draggedTask);
saveBoard();
}
}

function addTask(columnId){

const text = prompt("Enter task");

if(!text) return;

const task = createTask(text,columnId);

document.querySelector(`#${columnId} .task-list`).appendChild(task);

saveBoard();
}

function createTask(text,column){

const task = document.createElement("div");

task.className = `task ${column}`;
task.draggable = true;
task.ondragstart = drag;

task.innerHTML = `
<span>${text}</span>
<button class="delete">×</button>
`;

task.querySelector(".delete").onclick = ()=>{
task.remove();
saveBoard();
};

return task;
}

function saveBoard(){

const data = {
todo:getTasks("todo"),
doing:getTasks("doing"),
done:getTasks("done")
};

localStorage.setItem("kanban",JSON.stringify(data));
}

function getTasks(column){

const tasks = document.querySelectorAll(`#${column} .task span`);

return [...tasks].map(t=>t.innerText);
}

function loadBoard(){

const data = JSON.parse(localStorage.getItem("kanban"));

if(!data) return;

["todo","doing","done"].forEach(col=>{
data[col].forEach(task=>{
const el = createTask(task,col);
document.querySelector(`#${col} .task-list`).appendChild(el);
});
});
}

loadBoard();