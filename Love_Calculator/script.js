const boys=document.getElementById("boy")
const girls=document.getElementById("girl")
const result=document.getElementById("result")
const button=document.getElementById("calculate")
button.addEventListener("click",()=>{
    const b=boys.value.length;
    const g=girls.value.length;
    result.textContent=(b*g*b*g)%101;
})