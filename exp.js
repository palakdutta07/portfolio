// let transaction=[];
// function addTransaction(){
//     let text=document.getElementById("text").value;
//     let amount=+document.getElementById("amount").value;
//     if(text===""||amount===0)return;
//     let transaction={
//         id:Date.now(),
//         text,
//         amount
//     };
//     transactions.push(transaction);
//     updateUI();
// }
// function updateUI(){
//     let list=document.getElementById("list");
//     list.innerHTML="";
//     let balance=0, income=0, expense=0;
//     transactions.forEach(t=>{
//         balance+=t.amount;
//         if(t.amount>0)income+=t.amount;
//         else expense+=t.amount;
//         let li=document.createElement("li");
//         li.innerText=`{t.text}:₹{t.amount}`;
//         list.appendChild(li)
//     });
//     document.getElementById("balance").innerText=balance;
//     document.getElementById("income").innerText=income;
//     document.getElementById("expense").innerText=Math.abs(expense);
// }

let transactions = [];

function addTransaction() {
  let text = document.getElementById("text").value;
  let amount = +document.getElementById("amount").value;

  if (text === "" || amount === 0) return;

  let transaction = {
    id: Date.now(),
    text,
    amount
  };

  transactions.push(transaction);
  updateUI();
}

function updateUI() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  let balance = 0, income = 0, expense = 0;

  transactions.forEach(t => {
    balance += t.amount;

    if (t.amount > 0) income += t.amount;
    else expense += t.amount;

    let li = document.createElement("li");
    li.innerText = `${t.text}: ₹${t.amount}`;
    list.appendChild(li);
  });

  document.getElementById("balance").innerText = balance;
  document.getElementById("income").innerText = income;
  document.getElementById("expense").innerText = Math.abs(expense);
}





























