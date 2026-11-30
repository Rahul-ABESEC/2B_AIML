const first=document.getElementById("first")

const second=document.getElementById("second")

const operator=document.getElementById("operators")

const answer=document.getElementById("ans")
const button=document.getElementById("calc")
const finalresult=function(num1,num2,operand){
 
    if(operand==="add")
    {
        return num1+num2;
    }
    else if(operand=="subtract"){
        return num1-num2;
    }
    else if(operand=="multiply"){
        return num1*num2;
    }
    else if(operand=="modulo"){
        return num1%num2;
    }
 
    else{
        return num1/num2;
    }

}
button.addEventListener("click",(e)=>{
    e.preventDefault()
    const fnumber=Number(first.value.trim())
    const snumber=Number(second.value.trim())
    const o = operator.value;
    answer.textContent=`Answer : ${finalresult(fnumber,snumber,o)}`
})
