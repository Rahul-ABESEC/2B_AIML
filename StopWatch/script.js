const display = document.getElementById("time")
const startBtn = document.getElementById("start")
let totalseconds = 0;
let timer = null;
startBtn.addEventListener("click", () => {
    if(startBtn.textContent="Resume ⏩"){
        startBtn.textContent="Start ⏩"
    }
    if (timer !== null) return;

    timer = setInterval(() => {

        totalseconds++;

        const sec = (totalseconds % 60);
        const min = Math.floor(totalseconds / 60) % 60;
        const hrs = Math.floor(totalseconds / 3600) % 24;
        const days = Math.floor(totalseconds / 86400);

        display.textContent =
            `${days} Days ${hrs} Hrs ${min} Min ${sec} Sec`;

    }, 1000);

});
const stopBtn=document.getElementById("stop")
stopBtn.addEventListener("click",()=>{
    startBtn.textContent="Resume ⏩"
    clearInterval(timer)
    timer=null
    
})
const reset=document.getElementById("reset")
reset.addEventListener("click",()=>{
    totalseconds=0
    clearInterval(timer)
    timer=null
    display.textContent="0 Days 0 Hrs 0 Min 0 Sec"
    
})
const background=document.getElementById("root")
const setTheme=document.getElementById("theme")
setTheme.addEventListener("click",()=>{
    background.classList.toggle("Light")
    if(background.classList.contains("Light")){
        setTheme.textContent="Dark Mode 🌙";
        
    }
    else{
        setTheme.textContent="Light Mode ☀️";
        // display.style.color="white"
    }
})