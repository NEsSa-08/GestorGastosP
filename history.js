
const filter = document.getElementById("filter-history");
const table_history = document.getElementById("table-history-content");
//lado del movements:
const table_movements=document.getElementById("table-movements-content");

//traer el localstorage de los movimientos a esta pagina
let movementList = JSON.parse(localStorage.getItem("registros")) || [];
let incomeTotal = JSON.parse(localStorage.getItem("incomeTotal")) || 0;
let billsTotal = JSON.parse(localStorage.getItem("billsTotal")) || 0;
let totalBalance = JSON.parse(localStorage.getItem("totalBalance")) || 0;
let activityList = JSON.parse(localStorage.getItem("activityList")) || [];
//mostrar los movimientos en la tabla de history:
function showTableHistory(){

   
        readList(movementList,table_history);
    
}

function readList(array,table){
    array.forEach((movement,i)=>{
        const isIncome = movement.category === "income";
        const flechas = isIncome ? `↑` :`↓`;
        const claseColor = isIncome ? "flecha-verde": "flecha-roja";
       const color = isIncome ? "color-verde" : "color-rojo";
        const li = document.createElement("li");
        const div = document.createElement("div");
        div.classList.add("li-container");
        if(table===table_movements){
            li.innerHTML= `<span class="class-amount ${color}">$${movement.amount}   ${movement.activity}</span> <span class="${claseColor} classFlecha">${flechas}</span> <span class="classDesc"> desc: ${movement.desc}</span>`;

        }
        const button_delete=document.createElement("button");
        button_delete.classList.add("button-delete");
        
        button_delete.textContent="X"
        if(table===table_history){ 
            li.innerHTML= `<span class="class-amount ${color}">$${movement.amount}</span> <span class="${claseColor} classFlecha">${flechas}</span> <span class="classDesc"> desc: ${movement.desc}</span>`;
}

        li.addEventListener("click",()=>{
            console.log(`Has hecho click en el índice: ${i}`);
            const allButton = document.querySelectorAll(".button-delete");
            allButton.forEach((btn) =>{
                btn.classList.remove("active");
            });
            button_delete.classList.add("active");
        })
        button_delete.addEventListener("click",()=>{
            console.log("diste click al boton");
            if(movement.id){deleteMovement(movement.id);}
            showTableActivity()
            console.log(movementList);
        })
        
        div.appendChild(li);
        div.appendChild(button_delete);
        table.appendChild(div);
    });
    

}
//borrar moviemiento y actualizar data:
function deleteMovement(id){
    let vuelto=0;
    let category="";
    
    movementList= movementList.filter((movement)=>{
        if(movement.id !==id){
            return true;
        }else {
            const activity = {...movement,activity:"delete"};
            activityList.push(activity);
            localStorage.setItem("activityList",JSON.stringify(activityList))
            vuelto=movement.amount;
            category = movement.category;
            const categoryChoise= category === "income";
            if(categoryChoise){
                incomeTotal -=vuelto;
                totalBalance -=vuelto;
                localStorage.setItem("incomeTotal",incomeTotal);
                
            }   else {
                billsTotal -=vuelto;
                totalBalance +=vuelto;
                localStorage.setItem("billsTotal",billsTotal);

            }  
            
            localStorage.setItem("totalBalance",totalBalance);     
            return false;
        }
    });
    console.log("actividad:",activityList);
    console.log("monto: "+vuelto+ " and category: "+category);
   localStorage.setItem("registros",JSON.stringify(movementList));
    table_history.innerHTML="";
    showTableHistory();
}
document.addEventListener("click",(event)=>{
    if(!event.target.closest("#table-history-content li")){
        const allButtons = document.querySelectorAll(".button-delete");

        allButtons.forEach((btn) =>{
            btn.classList.remove("active");
        });
    }
})


//filter
filter.addEventListener("change",(event)=>{
    const optionChange = event.target.value;
    table_history.innerHTML="";
    if(optionChange==="all"){
        showTableHistory();
        console.log(movementList)
    }else{
        const filterList=movementList.filter(
        (movement)=> {
            
         const option = optionChange === "income";
         const categoryChange = option ? "income" : "bills";
        return movement.category === categoryChange;                
        });
        console.log(filterList);
        if(filterList.length===0){table_history.innerHTML="<span> No encontramos nada :|</span>"}
        readList(filterList,table_history);
    }            
});



//////table-movements:///////
function showTableActivity(){
    table_movements.innerHTML="";
    readList(activityList,table_movements);
}



//probar
console.log(activityList);
showTableActivity();
showTableHistory();