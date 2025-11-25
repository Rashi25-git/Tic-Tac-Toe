let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

const winPattern = [
   [0, 1, 2],
   [3, 4, 5],
   [0, 3, 6],
   [1, 4, 7],
   [2, 5, 8],
   [0, 4, 8],
   [2, 4, 6],
];

const resetGame = () => {
   turnO = true;
   enableBoxes();
   msgcontainer.classList.add("hide");

}

boxes.forEach((boxes) => {
   boxes.addEventListener("click", () => {
      console.log("box was clicked");
      if(turnO){ //player O
         boxes.innerText = "O";
         turnO = false;
      }else{  //player X
         boxes.innerText = "X";
         turnO = true;
      }
      boxes.disabled = true;

      checkWinner();
   });
});

let disableBoxes = () => {
   for(let box of boxes){
      box.disabled = true;
   }
}

const enableBoxes = () => {
   for(let box of boxes){
      box.disabled = false;
      box.innerText = "";
   }
}

const showWinner = (winner) => {
   msg.innerText = `Congratulations, Winner is ${winner}`;
   msgcontainer.classList.remove("hide");
   disableBoxes();
}

const checkWinner = () => {
   for(let pattern of winPattern){
      let position1val = boxes[pattern[0]].innerText;
      let position2val = boxes[pattern[1]].innerText;
      let position3val = boxes[pattern[2]].innerText;

      if(position1val != "" && position2val != "" && position3val != ""){
         if(position1val === position2val && position2val === position3val){
            console.log("winner", position1val);
            showWinner(position1val);
         }
      }
   }
};

resetBtn.addEventListener("click", resetGame);