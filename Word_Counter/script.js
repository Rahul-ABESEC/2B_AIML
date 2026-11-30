const textcontent=document.getElementById("textarea")
const words=document.getElementById("word")
const text=document.getElementById("text")
textcontent.addEventListener("input",()=>{
    const val=textcontent.value.trim()
    const wordcount=val.split(" ")
    text.textContent=`Text Count : ${val.length}`
    if(val===""){
        words.textContent=`Word Count : 0`
    }
    else{
        words.textContent=`Word Count : ${wordcount.length}`
    }
    
})