let twoSetColor = document.getElementById("count2Set").style.color = "#FF7C0A";
let twoSetCount = document.querySelectorAll('.twoSet').length;

if (twoSetCount >= 1) {
    document.getElementById("count2Set").textContent = twoSetCount + "\xa0";  
} else {
    document.getElementById("count2Set").textContent = "0" + "\xa0";
}
//This will figure out how many classes of "twoSet" have been applied, and print the number

if (twoSetCount == 1) {
    document.getElementById("twoSetText").textContent = "person has 2-set!"
}
else if (twoSetCount >= 10) {
    document.querySelectorAll("#count2Set, #twoSetText").forEach((el) => {
        el.classList.add('largerText');
    });
} else {
    document.querySelectorAll("#count2Set, #twoSetText").forEach((el) => {
        el.classList.add('smallerText');
    });
}
//This will make the text larger if there are 10 or more of the class, otherwise the text will be smaller

let fourSetColor = document.getElementById("count4Set").style.color = "gold";
let fourSetCount = document.querySelectorAll('.fourSet').length;

if (fourSetCount >= 1) {
    document.getElementById("count4Set").textContent = fourSetCount + "\xa0";  
} else {
    document.getElementById("count4Set").textContent = "0" + "\xa0";
}
//This will figure out how many classes of "fourSet" have been applied, and print the number

if (fourSetCount == 1) {
    document.getElementById("fourSetText").textContent = "person has 4-set!"

} else if  (fourSetCount >= 10) 
    document.querySelectorAll("#count4Set, #fourSetText").forEach((el) => {
        el.classList.add('largerText');
    });
 else {
    document.querySelectorAll("#count4Set, #fourSetText").forEach((el) => {
        el.classList.add('smallerText');
    });
}


//This will make the text larger if there are 10 or more of the class, otherwise the text will be smaller