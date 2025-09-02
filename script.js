const display = document.getElementById("display")
const buttons = document.querySelectorAll(".buttons button")

buttons.forEach( button => {
    button.addEventListener("click", () => {
        const value = button.textContent
        if(value === "C"){
            display.value = ""
        }else if(value === "="){
            try {
                display.value = eval(display.value)
            } catch (error) {
                display.value = "error"
            }
        }else {
            display.value += value
        }
    })
})

display.addEventListener("keydown" , (e) =>{
    if(e.key === "Enter"){
        try {
            display.value = eval(display.value)
        } catch (error) {
            display.value = "error"
        }
    }
})