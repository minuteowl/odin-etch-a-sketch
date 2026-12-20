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
        target.classList.add("colorize");
    }
})