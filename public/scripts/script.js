// const taskForm=document.getElementById("taskForm");
// const taskInput=document.getElementById("taskInput");
// const taskList=document.getElementById("taskList");

// taskForm.addEventListener("submit",(e)=>{
//     e.preventDefault();
//     const taskText=taskInput.value.trim();
//     if (taskText!=="") {
//         addTask(taskText);
//         taskInput.value="";
//     }
// });

// function addTask(text){
//     const li=document.createElement ("li");
//     const span=document.createElement ("span");
//     span.textContent=text;
//     const markDone=document.createElement("button");
//     markDone.innerHTML= "☑️";
//     markDone.addEventListener("click",()=>{
//         span.classList.toggle("markdone");
//     })
//     const deletebtn=document.createElement("button");
//     deletebtn.textContent = 'Delete';
//     deletebtn.addEventListener("click",()=>{
//         taskList.removeChild(li);
//     });
//     li.appendChild(markDone);
//     li.appendChild(span);
//     li.appendChild(deletebtn);
//     taskList.appendChild(li);

// }
const listNames=document.getElementsByClassName("listNames")
const doneMark=document.getElementsByClassName("doneMark");
doneMark.addEventListener("click",()=>{
  listNames.classList.toggle("markdone");
});