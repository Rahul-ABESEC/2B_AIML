
const leftbtn = document.getElementById("left");
const rightbtn = document.getElementById("right");

const dot=document.getElementsByClassName("dotscount")
let count = 1;

const img = document.getElementById("image");

const imgURL = [
    "",
    "My Picture/cutiepie.jpeg",
    "My Picture/cutiepie2.jpeg",
    "My Picture/cutiepie3.jpeg",
    "My Picture/cutiepie4.jpeg",
    "My Picture/cutiepie5.jpeg",

];

const imgcountshow = document.getElementById("imgcount");

function changeImage(newCount) {

    img.classList.add("fade");

    setTimeout(() => {

        count = newCount;
        img.src = imgURL[count];
        imgcountshow.textContent = count;

        img.onload = () => {
            img.classList.remove("fade");
        };

    }, 200);
}

// Previous Image
leftbtn.addEventListener("click", () => {
    if (count > 1) {
        changeImage(count - 1);
    }
});

// Next Image
rightbtn.addEventListener("click", () => {
    if (count < imgURL.length - 1) {
        changeImage(count + 1);
    }
});