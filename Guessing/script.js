const parent=document.getElementById("blocks")
const box=document.getElementById("how")

const element=document.createElement("h3")
const guessed=(e)=>{
const n=e.target.textContent
const guess=Math.floor(Math.random()*(8+1)+1)

element.style.color="white"
box.after(element)
if(n==guess){
    
    element.textContent="You Guessed the right number"
    
}
else{
    element.textContent=`You Guessed the wrong number the number was ${guess}`
    
}



}

const resetbutton=document.getElementById("reset")
resetbutton.addEventListener("click",()=>{
    element.textContent=""

})

parent.addEventListener("click",guessed)
