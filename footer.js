// 1. All imports MUST be at the very top
import { departmentRegistry } from "./registry.js";

// 2. Then your variables and functions
const userSelection = document.querySelector("#dept");


async function showeligibility(selectedDept) {
  const loadDepteli = departmentRegistry[selectedDept];
  const module = await loadDepteli();
  const result1 = module.elicheck(); 
  
  const displaySpan = document.querySelector("#eligibility");
  
  // This "if" statement prevents the code from crashing if the span is missing
  if (displaySpan) {
    displaySpan.innerHTML = result1;
  } else {
    console.warn("Could not find the element #eligibility on the page.");
  }
}
// 3. Finally, your event listeners
userSelection.addEventListener("change", (event) => {
    const selectedDept = event.target.value;
    console.log("Selected:", selectedDept);
    const userData = { utmeScore: 250 };
    showeligibility(selectedDept);
});
