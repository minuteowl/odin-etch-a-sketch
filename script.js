const container = document.querySelector("#container");

generateGrid(16);

function generateGrid(num){
    for(i = 1; i <= num; i++){
        const row = document.createElement("div");
        row.classList.add("row");
        for(j = 1; j <= num; j++){
            const col = document.createElement("div");
            col.classList.add("col");
            const id = `r${i}c${j}`
            col.setAttribute("id",id)
            //col.textContent = `r${i}c${j}`;
            row.appendChild(col);
        }
        container.appendChild(row);
    }
}


const btn = document.querySelector("button");
btn.addEventListener('click', () => {
    let answer=""
    do{
    answer = prompt("Select the grid resolution","16");
    console.log(answer);
    }while (+answer > 100)
    container.textContent = ""
    generateGrid(+answer);

})

//changed mouseenter to mouseover to allow bubbling
document.addEventListener('mouseover', e => {
    let target = e.target;
    if (target.matches(".col")){
        if (target.getAttribute("style") == undefined){
            target.style.background = setRandomRGB(); 
        }else{
            target.style.background = darkenColor(target.style.background);
        }
    }
})

function setRandomRGB(){
    const randomR = Math.floor(Math.random()*256);
    const randomG = Math.floor(Math.random()*256);
    const randomB = Math.floor(Math.random()*256);
    return `rgb(${randomR} ${randomG} ${randomB} / 10%)`;
}

function darkenColor(currentColor){
    let breakoutArr = currentColor.split(",");
    let transformOpacity = parseFloat(breakoutArr.pop())+0.1;
    breakoutArr.push(" "+transformOpacity+")")
    return breakoutArr.join(",");
}