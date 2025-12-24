let boxes = document.querySelectorAll(".box") //return a collection or array
let reset = document.querySelector("#reset")
let newgame = document.querySelector("#new-game")
let turnO = true;
let win = document.querySelector(".win")
let msg = document.querySelector(".msg")
const winptrns = [
    [0, 1, 2],  // Top row
    [3, 4, 5],  // Middle row
    [6, 7, 8],  // Bottom row
    [0, 3, 6],  // Left column
    [1, 4, 7],  // Middle column
    [2, 5, 8],  // Right column
    [0, 4, 8],  // Main diagonal
    [2, 4, 6]   // Other diagonal
];

boxes.forEach(box=>{
    box.addEventListener("click",()=>{
        // console.log("Button was clicked")
        if (turnO === true) {
            box.innerText = "✔"
            box.style.color = "#548687"
            turnO = false
        }
        else{
            box.innerText = "X"
            turnO = true
            box.style.color = "#b0313e"
        }
        box.disabled = true
        checkwinner();  //
       
    })

})

const showwinner = (a)=>{
    win.innerText =`Congrats! Winner is ${a}.`

}
const disablebtns = ()=>{
    for(let box of boxes){
        box.disabled = true
    }
}
const enablebtns = ()=>{
    for(let box of boxes){
        box.disabled = false
        box.innerText = ""
        box.style.background = ""
    }
}
const resetgame = ()=>{
    turnO = true
    enablebtns()
    msg.classList.add("hide")



}

const checkwinner = ()=>{
    for(ptrn of winptrns){
        // console.log(ptrn[0],ptrn[1],ptrn[2])
        // console.log(boxes[ptrn[0]].innerText,boxes[ptrn[1]].innerText,boxes[ptrn[2]].innerText)
        let pos1val = boxes[ptrn[0]].innerText ;
        let pos2val = boxes[ptrn[1]].innerText ;
        let pos3val = boxes[ptrn[2]].innerText ;
        if (pos1val!="" && pos2val!="" && pos3val!="" ) {
            if (pos1val === pos2val && pos2val===pos3val) {
                // console.log("winner",ptrn[0],pos1val,ptrn[1],pos2val,ptrn[2],pos3val)
                msg.classList.remove("hide")
                showwinner(pos1val);
                disablebtns()
                if (pos1val === "X") {
                    boxes[ptrn[0]].style.background = " #cca0a4"
                    boxes[ptrn[1]].style.background = " #cca0a4"
                    boxes[ptrn[2]].style.background = " #cca0a4"
                    
                }
                else{
                    boxes[ptrn[0]].style.background = " rgb(18, 233, 236)"
                    boxes[ptrn[1]].style.background = " rgb(18, 233, 236)"
                    boxes[ptrn[2]].style.background = " rgb(18, 233, 236)"
                }

            }
            
        }
    }
}



reset.addEventListener("click",resetgame)
newgame.addEventListener("click",resetgame)

