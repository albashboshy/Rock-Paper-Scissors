let year = document.querySelector(".year");
year.innerHTML = `${new Date().getFullYear()}`;

let list = [];
if (localStorage.getItem("list")) {
  list = JSON.parse(localStorage.getItem("list"));
} else {
  localStorage.setItem("list", JSON.stringify(list));
}
let btns = document.querySelectorAll(".btns button");
btns.forEach((btn) => {
  btn.addEventListener("click", () => {
       let computer = computerChoice().toLowerCase();
    let player = btn.id.trim().toLowerCase();
    let result = document.querySelector(".result");
     if (list.length >= 10) {
        return list =[]
    }
    
 
    flip()
    setTimeout(() => {
        if (player === "rock" && computer === "paper") {
      result.innerHTML = "You lose";
      result.style.backgroundColor= "red";
    } else if (player=== "rock" && computer === "scissors") {
      result.innerHTML = "You win";
      result.style.backgroundColor = "green";
      list.push("You win");
      localStorage.setItem("list", JSON.stringify(list));
    } else if (player === "paper" && computer === "rock") {
     result.innerHTML = "You win";
     result.style.backgroundColor = "green";
      list.push("You win");
      localStorage.setItem("list", JSON.stringify(list));
    } else if (player === "paper" && computer === "scissors") {
      result.innerHTML = "You lose";
      result.style.backgroundColor = "red";
    } else if (player === "scissors" && computer === "rock") {
      result.innerHTML = "You lose";
      result.style.backgroundColor = "red";
    } else if (player=== "scissors" && computer === "paper") {
      result.innerHTML = "You win";
      result.style.backgroundColor = "green";
      list.push("You win");
      localStorage.setItem("list", JSON.stringify(list));
    } else {
      result.innerHTML = "Draw";
      result.style.backgroundColor="gray";
    }

    drawtable();
    }, 600)
  
   

    
  });
});



function flip (){
    let img = document.querySelector(".right-side img");
    if(img.classList.contains("flip")) {
    img.classList.remove("flip");
    }
    void img.offsetWidth
    
    img.classList.add("flip");
  
        
      
  
   

}
function drawtable() {
  let table = document.querySelector(".table");
  
  table.innerHTML = "";
  list.forEach((item, index) => {
    table.innerHTML += `<li><span>${index+1} </span> <span> ${item}</span></li>`
  });
}

drawtable();

function computerChoice() {
  let rand = Math.floor(Math.random() * 3);
  return btns[rand].id;
}

let reset = document.querySelector(".reset-btn button");
reset.addEventListener("click", () => {
  list = [];
  localStorage.setItem("list", JSON.stringify(list));
  drawtable();
});
