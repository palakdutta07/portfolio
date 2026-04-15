//  const quiz = [
//       {
//         question: "Who is known as the father of Indian Constitution?",
//         answers: ["Jawaharlal Nehru", "Dr.BR Ambedkar", "Saradar Vallabh Bhai Patel","Mahatma gandhi"],
//         correct: 1
//       },
//       {
//         question: "What is the minimu age required to become the Prime minister of India?",
//         answers: ["35 yrs", "30 yrs", "25v yrs","21 yrs"],
//         correct: 2
//       },
//       {
//         question: "What is the tenure of Vice President of India?",
//         answers: ["4yrs", "5yrs", "6yrs","2yrs"],
//         correct: 1
//       },
//       {
//         question:"Who appoints the chief Election commissioner of India?",
//         answers:["Prime Minister","Parliament","President of India","Law Minister"],
//         correct:2
//       },
//     ];
//     console.log(quiz)
// let x=document.getElementById("Q.1")
// x.addEventListener("click",function(){

// })
// let a =document.getElementById("1")
// a.addEventListener("click",function(){

// })
// let b =document.getElementById("2")
// b.addEventListener("click",function(){
    
// })
// let c =document.getElementById("3")
// c.addEventListener("click",function(){
    
// })
// let y=document.getElementById("Q.2")
// y.addEventListener("click",function(){

// })
// let d =document.getElementById("4")
// d.addEventListener("click",function(){

// })
// let e =document.getElementById("5")
// e.addEventListener("click",function(){
    
// })
// let f =document.getElementById("6")
// f.addEventListener("click",function(){
    
// })
// let z=document.getElementById("Q.1")
// z.addEventListener("click",function(){

// })
// let g =document.getElementById("1")
// g.addEventListener("click",function(){

// })
// let h =document.getElementById("2")
// h.addEventListener("click",function(){
    
// })
// let i =document.getElementById("3")


// btn.addEventListener("click",checkScore() {

//     let score = 0;

//     let q0 = document.querySelector('input[name="q0"]:checked');
//     let q1 = document.querySelector('input[name="q1"]:checked');
//     let q2 = document.querySelector('input[name="q2"]:checked');
//     let q3 = document.querySelector('input[name="q3"]:checked');

//     // Check if all questions are answered
//     if (!q0 || !q1 || !q2 || !q3) {
//         alert("⚠️ Please attempt all questions");
//         return;
//     }

//     // Correct answers (based on your quiz array)
//     if (Number(q0.value) === 1) score++; // Dr. BR Ambedkar
//     if (Number(q1.value) === 2) score++; // 25 yrs
//     if (Number(q2.value) === 1) score++; // 5 yrs
//     if (Number(q3.value) === 2) score++; // President

//     document.getElementById("result").innerText =
//         "🎯 Your Score = " + score + "/4";
// })
// function checkScore() {
//     alert("Now working ✅");
// }
// function checkScore() {

//     let score = 0;

//     // Question 1 (correct = 1)
//     let q0 = document.querySelector('input[name="q0"]:checked');
//     if (q0 && Number(q0.value) === 1) {
//         score++;
//     }

//     // Question 2 (correct = 1)
//     let q1 = document.querySelector('input[name="q1"]:checked');
//     if (q1 && Number(q1.value) === 1) {
//         score++;
//     }

//     // Question 3 (correct = 1)
//     let q2 = document.querySelector('input[name="q2"]:checked');
//     if (q2 && Number(q2.value) === 1) {
//         score++;
//     }

//     // Question 4 (correct = 1)
//     let q3 = document.querySelector('input[name="q3"]:checked');
//     if (q3 && Number(q3.value) === 1) {
//         score++;
//     }

//     // Result Message
//     let message = "";

//     if (score === 4) {
//         message = " 🎉 Excellent!";
//     } 
//     else if (score >= 2) {
//         message = " 👍 Good Job!";
//     } 
//     else {
//         message = " 😅 Try Again!";
//     }

//     // Show Result
//     document.getElementById("result").innerText =
//         "🎯 Your Score = " + score + "/4" + message;
// }


































