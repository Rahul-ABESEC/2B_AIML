const input=document.getElementById("password")
const message=document.getElementById("check")
input.addEventListener("input",()=>{
    const password=input.value.trim()
    
    let isCapital=/[A-Z]/.test(password)
    let isSmall=/[a-z]/.test(password)
    let isSpecialCh=/[^A-Za-z0-9]/.test(password)
    let isdigits=/[0-9]/.test(password)
    let score=0
    if(password.length<5){
          message.textContent="Weak";
        message.style.color="red";
        return
    }
    if(isCapital){
        score++
    }
    if(isSmall){
        score++
    }
    if(isSpecialCh){
        score++
    }
    if(isdigits){
        score++
    }
    if(score<2){
        message.textContent="Weak";
        message.style.color="red";
    }

    else if(score<4){
        message.textContent="Medium";
        message.style.color="orange";
    }
    else{
        message.textContent="strong";
        message.style.color="green";
    }

})
