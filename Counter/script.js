const counter=document.getElementById("counts")
const increment=document.getElementById("increment")
const decrement=document.getElementById("decrement")
const refresh=document.getElementById("refresh")
increment.addEventListener("click",()=>{
    counter.textContent=Number(counter.textContent)+1
})
decrement.addEventListener("click",()=>{
    
    if(counter.textContent==0){
        return;
    }
    counter.textContent=Number(counter.textContent)-1
    
})
refresh.addEventListener("click",()=>{
    counter.textContent=0
})
