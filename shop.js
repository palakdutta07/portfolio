let total = 0;

function addItem() {
    let item = document.getElementById("item").value;
    let price = document.getElementById("price").value;
    let qty = document.getElementById("qty").value;

    if (item === "" || price === "" || qty === "") {
        alert("Please fill all fields!");
        return;
    }

    let itemTotal = price * qty;
    total += itemTotal;

    // Show item in list
    let li = document.createElement("li");
    li.innerText = item + " - ₹" + price + " x " + qty + " = ₹" + itemTotal;
    document.getElementById("list").appendChild(li);

    // Update total
    document.getElementById("total").innerText = total;

    // Clear inputs
    document.getElementById("item").value = "";
    document.getElementById("price").value = "";
    document.getElementById("qty").value = "";
}