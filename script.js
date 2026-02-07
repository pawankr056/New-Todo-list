let btn = document.querySelector("button");
let inpt = document.querySelector("input");
let container = document.querySelector(".container");

 let todoList =[];

btn.addEventListener("click",()=>{
    let inptValue= inpt.value.trim();
    if(inptValue ===""){
        // alert("Pleas enter a task");
        return;
    }
    todoList.push(inptValue);
    inpt.value="";
    display();    
});

function display(){
    container.innerHTML="";

    todoList.forEach( (task,index) => {
        let div = document.createElement("div");
        div.classList.add("newDiv");
        div.innerHTML=`<h1>.</h1>
       <p> ${task} </p>
       <button onclick="deleteTask(${index})" id="dlt">
          <i class="fa-solid fa-delete-left"></i>       
       </button> 
        <button onclick="editTask(${index})" id="edt">
          <i class="fa-solid fa-pen"></i>
        </button>
        `;
        container.appendChild(div);
    });
}

function deleteTask(index){
    todoList.splice(index,1);
    display();
}
function editTask(index){
    let newValue = prompt("edit task",todoList[index]);
    todoList[index]=newValue;
    display();

}