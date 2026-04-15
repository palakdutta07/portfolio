// // let x=prompt("Enter your name:")
// // let correctpin=200507
// // let y=document.getElementById("pw")
// // let z=document.getElementById("pw2")
// // let pins=document.getElementById("pin").value
// // pins.addEventListner("")
// // let correctPin = "1234";
// // let balance = 1000;

// // function checkPin() {
// //     let enteredPin = document.getElementById("pin").value;

// //     if (enteredPin === correctPin) {
// //         document.getElementById("login").style.display = "none";
// //         document.getElementById("menu").style.display = "block";
// //     } else {
// //         alert("Wrong PIN!");
// //     }
// // }

// // function checkBalance() {
// //     document.getElementById("output").innerText = "Balance: ₹" + balance;
// // }

// // function depositMoney() {
// //     let amount = prompt("Enter amount to deposit:");

// //     amount = Number(amount);

// //     if (amount > 0) {
// //         balance += amount;
// //         document.getElementById("output").innerText = "Deposited ₹" + amount;
// //     } else {
// //         alert("Invalid amount");
// //     }
// // }

// // function withdrawMoney() {
// //     let amount = prompt("Enter amount to withdraw:");

// //     amount = Number(amount);

// //     if (amount > 0 && amount <= balance) {
// //         balance -= amount;
// //         document.getElementById("output").innerText = "Withdrawn ₹" + amount;
// //     } else {
// //         alert("Invalid or insufficient balance");
// //     }
// // }

// // function logout() {
// //     document.getElementById("menu").style.display = "none";
// //     document.getElementById("login").style.display = "block";
// // }
// let correctpin=2509;
// let btn=document.getElementById("menu");
// btn.addEventListener("click",checkpin()){
//     let x=prompt("Enter your pin");
//     if(x==correctpin){
//         alert("Access Granted✅")
//     }else{
//         alert("Wrong pin❌")
//     }
// }
let correctpin = 2509;

let btn = document.getElementById("11");

btn.addEventListener("click", function () {

    let x = prompt("Enter your PIN");

    if (x == correctpin) {
        alert("Access Granted ✅");
    } else {
        alert("Wrong PIN ❌");
    }

});


