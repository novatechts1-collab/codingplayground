// 1. All imports MUST be at the very top
import { departmentRegistry } from "./registry.js";

// 2. Then your variables and functions
const userSelection = document.querySelector("#dept");

async function processEligibility(selectedDept, userData) {
    const loadDeptLogic = departmentRegistry[selectedDept];
    if (!loadDeptLogic) {
        console.error("Error: Department not found in registry");
        return;
    }
    const module = await loadDeptLogic();
    console.log(module)
    const result = module.analyse(userData);
    console.log(result);
}

// 3. Finally, your event listeners
userSelection.addEventListener("change", (event) => {
    const selectedDept = event.target.value;
    console.log("Selected:", selectedDept);
    const userData = { utmeScore: 250 };
    processEligibility(selectedDept, userData);
});
window.addEventListener("eligibility-updated-eng", (event) => {
  const span = document.querySelector("#eligiblity");
  if(span)
  {span.textContent = event.detail.message;
    console.log(message)
  }
})