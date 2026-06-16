//console.log("hello");==
const first = document.getElementById("p1")
first.innerHTML = "ooooooo"
function example()
{
    console.log("hii hello ")
}
const input = document.getElementById("input");
const output = document.getElementById("inputFeid");
input.addEventListener("input",()=>{
    output.textContent = input.value
})

const second = document.createElement("p");
second.textContent = "new Paragraph"
document.body.appendChild(second)

second.remove();