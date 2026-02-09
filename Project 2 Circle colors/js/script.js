let cicrle = document.getElementById("circle");
let btnchange = document.querySelector(".btnchange");
let colors = ["blue" , "green" , "yellow" , "purple" , "pink" , "orange"];  
let i = 0;  

btnchange.addEventListener("click" , function(){
cicrle.style.backgroundColor = colors[i];
this.style.backgroundColor = colors[i];
i++;

if (i == colors.length){
    i = 0;
}


});



let container = document.getElementById("container");
btnchange.addEventListener("click", function () {
    container.style.borderColor = colors[i];  
});



