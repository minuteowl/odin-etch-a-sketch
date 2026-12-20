const container = document.querySelector(".container");

for(i = 1; i <= 16; i++){
    const row = document.createElement("div");
    row.classList.add("row");
    for(j = 1; j <= 16; j++){
        const col = document.createElement("div");
        col.classList.add("col");
        const id = `r${i}c${j}`
        col.setAttribute("id",id)
        //col.textContent = `r${i}c${j}`;
        row.appendChild(col);
    }
    container.appendChild(row);
}
// build a column of all of the boxes (by class .col)
const boxes = document.querySelectorAll(".col");
// we use the .forEach method to iterate through each button
boxes.forEach((box) => {
  // and for each one we add a 'mouseEnter' listener
  box.addEventListener("mouseenter", (event) => {
    box.classList.add("colorize");
    //console.log(box);
  });
});
