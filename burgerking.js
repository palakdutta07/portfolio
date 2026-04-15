alert("Welcome to Burger king🍔!");
console.log("Welcome to Burger king🍔!")
let menu="menu:\n.whooper burger-rs.150\n2.crispy veg-rs.100\n3.chicken wings-rs.120";
alert(menu);
let item=prompt("Enter the item number(1/2/3):");
let quantity=prompt("Enter quantity");
item=Number(item);
quantity=Number(quantity);
let price=0;
if(item===1){
    price=150*quantity;
    console.log("price=150*quantity");
}
else if(item===2){
    price=100*quantity;
    console.log("price=100*quantity");
}
else if(item===3){
    price=120*quantity;
    console.log("price=120*quantity");
}
else{
alert("invalid number!");
console.log("invalid number!")
}
let hascoupon=prompt("Do you have a coupon code?(yes/no):");
let discount=0;
let finalprice=price;
if(hascoupon.toLowerCase()==="yes"){
    let code=prompt("Enter your coupon code:");
    if(code==="KING50"){
        discount=price*0.5;
        finalprice=price-discount;
        alert("Applying coupon...\noriginal price:rs."+finalprice);
        console.log("Applying coupon...\noriginal price:rs."+finalprice)

    }
    else{
        alert("Invalid coupon  code.\nNo discount applied.\nFinalprice.rs."+finalprice)
        console.log("Invalid coupon  code.\nNo discount applied.\nFinalprice.rs."+finalprice)
    }
} 
else{
    alert("No coupon applied.\nfinalprice:rs."+finalprice);
    console.log("No coupon applied.\nfinalprice:rs."+finalprice)
}
alert("Thanks for ordering at Burger king!🍔");
console.log("Thanks for ordering at Burger king!🍔")