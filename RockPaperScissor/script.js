function opponent(){
    let randomNum = Math.floor(Math.random() * 3) + 1;
    if(randomNum==1){
        return "✊"
    }
        
    else if(randomNum==2){
        return "🤚"
    }
    else{
        return "✌️"
    }
}
function  result(me,pc){
    if(me=="✊"&&pc=="✌️" || me=="✌️" && pc=="🤚"||me=="🤚"&&pc=="✊"){
        displayresult.textContent="You Win! 🎉"
        displayresult.style.color="green"
        displayresult.style.fontWeight="900"
        score.textContent=Number(score.textContent)+1
    }
    else if(me=="✊"&& pc=="✊"|| me=="✌️" && pc=="✌️" || me=="🤚" && pc=="🤚"){
        displayresult.textContent="It's a draw!"
        displayresult.style.color=" rgb(255, 200, 0)"
        displayresult.style.fontWeight="900"
        draw.textContent=Number(draw.textContent)+1
    }
    else{
        displayresult.textContent="Computer Wins 🤖"
        displayresult.style.color="red"
        displayresult.style.fontWeight="900"
        loose.textContent=Number(loose.textContent)+1
    }

}
const score=document.getElementById("bigdaddy")
const draw=document.getElementById("drawbaby")
const loose=document.getElementById("loose")
const displayresult=document.getElementById("display")
const opponentm=document.getElementById("pcmove")
const rockbtn=document.getElementById("rock")
const selected=document.getElementById("showop")
rockbtn.addEventListener("click",()=>{
    selected.textContent="✊"
    opponentm.textContent=opponent()
    result(selected.textContent,opponentm.textContent)
})
const paperbtn=document.getElementById("paper")
paperbtn.addEventListener("click",()=>{
    selected.textContent="🤚"
    opponentm.textContent=opponent()
    result(selected.textContent,opponentm.textContent)
})
const scissorbtn=document.getElementById("scissor")
scissorbtn.addEventListener("click",()=>{
    selected.textContent="✌️"
    opponentm.textContent=opponent()
    result(selected.textContent,opponentm.textContent)
})
