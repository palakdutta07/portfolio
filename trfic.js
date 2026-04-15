let btn1 = document.getElementById("red")
let btn2 = document.getElementById("yellow")
let btn3 = document.getElementById("green")

function hideOthers(activeBtn) {
    let buttons = [btn1, btn2, btn3]

    buttons.forEach(btn => {
        if (btn !== activeBtn) {
            btn.style.display = "none"
        }
    })
}

btn1.addEventListener("click", function () {
    btn1.innerText = "Stop"
    btn1.style.color = "white"
    hideOthers(btn1)
})

btn2.addEventListener("click", function () {
    btn2.innerText = "Wait"
    btn2.style.color = "white"
    hideOthers(btn2)
})

btn3.addEventListener("click", function () {
    btn3.innerText = "Go"
    btn3.style.color = "white"
    hideOthers(btn3)
})
