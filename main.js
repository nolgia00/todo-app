const addButton = document.getElementById("add-button");
const tasks = document.getElementById("tasks");

const taskContainer = document.createElement("ul");
const inputEle = document.createElement("input")
inputEle.type = "text";
const removeTaskBtn = document.createElement("button");
removeTaskBtn.textContent = "X";
removeTaskBtn.style.backgroundColor = "red";
removeTaskBtn.className = "remove-btn";

addButton.style.position = "absolute";
addButton.style.top = "111px";
addButton.style.left = "220px";
addButton.style.backgroundColor = "green";

addButton.addEventListener("click",()=>{
  let cloneContainer = taskContainer.cloneNode(true);
  let clone = inputEle.cloneNode(true);
  let cloneBtn = removeTaskBtn.cloneNode(true);

  tasks.appendChild(cloneContainer);
  cloneContainer.appendChild(clone);
  cloneContainer.appendChild(cloneBtn);
})

tasks.addEventListener("click",(event)=>{
  if(event.target.classList.contains("remove-btn")){
    event.target.parentElement.remove();
  }
})




