let movieprice=250;
let x=document.getElementById("11")
x.addEventListener("click",function(){
    let age=prompt("Enter your Age:")
    if(age<5||age==5){
      alert("Ticket is Free🎟️")
    }
    if(age>5||age<50){
        alert("Ticket price is 250🎟️")
    }
    else{
        alert("You got a discount of rs.100")
        alert("Ticket price is 150🎟️")
    }
})
