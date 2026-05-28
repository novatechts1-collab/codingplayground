console.log("imhere")
let isClicked = false;
function show(){
  const img = document.querySelector("#second");
  const btn = document.querySelector("#mobile-btn");
  const overlay = document.querySelector(".mobile-dropdown-wrapper");
  btn.addEventListener("click", () => {
      isClicked = !isClicked
      if(isClicked){
        overlay.classList.toggle("active")
      } 
      if(overlay.classList.contains("active")) {
        img.src ="solar_close-square-bold.png";
      }
      else {
        img.src = "solar_hamburger-menu-bold.png";
      }
  }
  )
};
show();
