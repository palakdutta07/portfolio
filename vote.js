let btn=document.getElementById("11");
btn.addEventListener("click",function(){
    let x=prompt("Enter your Age:");
    if(x==18||x>18){
        alert("You Are Eligible for voting✅")
    }else{
        alert("You Are not Eligible for voting❌")
    }
})
