const target=new Date(2027,0,1,0,0,0,0)
const targettimestamp= target.getTime();
const days=document.getElementById("dayscount")
const minutes=document.getElementById("mincount")
const sec=document.getElementById("seccount")
const hours=document.getElementById("hrscount")
const timer=setInterval(()=>{
const current_time=Date.now()
const remainingtime=targettimestamp-current_time
    if (remainingtime <= 0) {
        days.textContent = "00";
        hours.textContent = "00";
        minutes.textContent = "00";
        sec.textContent = "00";
         clearInterval(timer);
    return;
    }
    
const totalSeconds = Math.floor(remainingtime / 1000);
days.textContent=Math.floor(totalSeconds/(60*60*24))
hours.textContent=Math.floor(totalSeconds%(60*60*24)/(60*60))
minutes.textContent=Math.floor(totalSeconds%(60*60)/(60))
sec.textContent=Math.floor(totalSeconds%(60))
},1000)



// buttons working functionality
const background=document.getElementById("root")
const modechanger=document.getElementById("mode")
modechanger.addEventListener("click",()=>{
    background.classList.toggle("Light");
    if(background.classList.contains("Light"))
    {
        modechanger.textContent="Dark Mode 🌙"
    }
    else{
        modechanger.textContent="light Mode ☀️"
    }
})

