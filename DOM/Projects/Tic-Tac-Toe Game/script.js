let gameContainer = document.querySelector(".game_container");
let position = document.querySelectorAll(".game_container button");
let x = true;
let winPattern = null;
let msgBox = document.querySelector(".msg_box");
let gameSection = document.querySelector(".game_section");
let header = document.querySelector("header");
let resetButton = document.querySelector(".reset_button");
let newGameBtn = document.querySelector(".msg_box button");
winMsg = document.querySelector(".msg_box span");
drawMsg = document.querySelector(".msg_box p");
let winner = "";
let count = 0;
const winSound = new Audio("win.mp3");



gameContainer.addEventListener("click", (event)=>{
  const box = event.target.closest("button");
  if(!box) return
  if (x){
  box.innerText = "X";
    x = false;
  }
  else{
   box.innerText = "O";
    x = true; 
  }
box.disabled = true;
count++;
  
  if(showWin()){
  msgBox.classList.remove("hide")
  gameSection.classList.add("hide")
  header.classList.add("hide")
  winMsg.innerText = `The Winner is ${winner}`;
  winSound.play();
  }
  else if (count === 9){
  msgBox.classList.remove("hide")
  gameSection.classList.add("hide")
  header.classList.add("hide")
  drawMsg.innerText = "Draw!";
    
  }
})

let showWin = ()=>{
  //Rows
  if (position[0].innerText !== "" && position[0].innerText === position[1].innerText && position[1].innerText === position[2].innerText){
  winner = position[0].innerText;
   return true;
  }
  
  else if (position[3].innerText !== "" && position[3].innerText === position[4].innerText && position[4].innerText === position[5].innerText){
  winner = position[3].innerText;
   return true;
   
}

else if (position[6].innerText !== "" && position[6].innerText === position[7].innerText && position[7].innerText === position[8].innerText){
winner = position[6].innerText;
return true;
  
  }

//Columns
 else if (position[0].innerText !== "" && position[0].innerText === position[3].innerText && position[3].innerText === position[6].innerText){
  winner = position[0].innerText;
   return true;
   
}
  
  else if (position[1].innerText !== "" && position[1].innerText === position[4].innerText && position[4].innerText === position[7].innerText){
  winner = position[1].innerText;
   return true;
   
}

 else if (position[2].innerText !== "" && position[2].innerText === position[5].innerText && position[5].innerText === position[8].innerText){
  winner = position[2].innerText;
   return true;
}

  //Diagonal
  
  else if (position[0].innerText !== "" && position[0].innerText === position[4].innerText && position[4].innerText === position[8].innerText){
  winner = position[0].innerText;
    return true;
}
 else if (position[2].innerText !== "" && position[2].innerText === position[4].innerText && position[4].innerText === position[6].innerText){
  winner = position[2].innerText;
   return true;
}
  else { 
   return false;
  }
  
}
resetButton.addEventListener("click", ()=>{
  position.forEach((btn)=>{
    btn.innerText = "";
    btn.disabled = false;
    x = true;
    winner = "";
    count = 0;
  })
})

newGameBtn.addEventListener("click", ()=>{
  msgBox.classList.add("hide");
  gameSection.classList.remove("hide");
  header.classList.remove("hide")
  position.forEach((btn)=>{
    btn.innerText = "";
    btn.disabled = false;
    x = true;
    winner = "";
    count = 0;
})
})





