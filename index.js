const task = document.getElementById("task")
const btn = document.getElementById("btn-sub")
const item = document.getElementById("task-items")

btn.onclick = ()=>{
    const items = task.value;
    const addedlist = document.createElement("li");
    addedlist.style.listStyleType = "none";
   if(items==""){
    alert("task undefined!");
   }
   else{

    addedlist.innerHTML = items;
    item.appendChild(addedlist);
    addedlist.classList.add("list");
   // console.log(addedlist.className);

    const check = document.createElement("button");
    check.innerHTML = "✔";
    check.onclick = ()=> {
        addedlist.style.textDecoration = "line-through";
        addedlist.style.color = "grey";
    
    }
    check.classList.add("box");
   addedlist.appendChild(check);
   //console.log(check.className)
}
}