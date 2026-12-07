
const amount = document.getElementById("amount");
const description = document.getElementById("description");
const category = document.getElementById("category");
const aviso = document.getElementById("aviso");
const add_button= document.getElementById("add");
const total_balance = document.getElementById("total-balance");
const income = document.getElementById("income");
const bills = document.getElementById("bills");


let movementList = JSON.parse(localStorage.getItem("registros")) || [];
let incomeTotal = JSON.parse(localStorage.getItem("incomeTotal")) || 0;
let billsTotal = JSON.parse(localStorage.getItem("billsTotal")) || 0;
let totalBalance = JSON.parse(localStorage.getItem("totalBalance")) || 0;
let activityList = JSON.parse(localStorage.getItem("activityList")) || [];


add_button.addEventListener("click",()=>{
    if(amount.value<=0){
        aviso.classList.add("active");
        amount.classList.add("active");
    }else{
        aviso.classList.remove("active");
        amount.classList.remove("active");
        addMovement();
    }
    console.log(activityList);
})



function addMovement(){
const movements = {id:Date.now(),desc:description.value,amount:Number(amount.value),category:category.value};
movementList.push(movements);
const activity = {...movements,activity:"add"}
activityList.push(activity);
localStorage.setItem("activityList",JSON.stringify(activityList));
localStorage.setItem("registros",JSON.stringify(movementList));
console.log(movementList);
showPanel(movements);
description.value="";
amount.value="";
category.value="";
}

function showPanel(movementt){
    const itMovement = Number(movementt.amount);
    if(movementt.category == "income"){
        incomeTotal += itMovement;
        localStorage.setItem("incomeTotal",incomeTotal);
        income.textContent=`$${incomeTotal}`;
        balanceTotal(itMovement,"income");
    }else{
        billsTotal +=itMovement;
        localStorage.setItem("billsTotal",billsTotal);
        bills.textContent=`$${billsTotal}`;
        balanceTotal(itMovement,"bills");
    }
}

function balanceTotal(amount,category){
    if(category==="income"){
        totalBalance +=amount;
    }else{
        totalBalance -=amount;
    }
    localStorage.setItem("totalBalance",totalBalance);
    total_balance.textContent=`$${totalBalance}`;

}

function cargarDatos(){
   total_balance.textContent=`$${totalBalance}` ;
    income.textContent =`$${incomeTotal}` ;
   bills.textContent =  `$${billsTotal}`;
}

//probar

cargarDatos()
console.log(movementList);

