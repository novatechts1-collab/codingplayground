import { departmentRegistry } from "./registry.js";

const userSelection = document.querySelector("#dept");

async function showeligibility(selectedDept) {
    const loadDepteli = departmentRegistry[selectedDept];
    const module = await loadDepteli();
    const result1 = module.elicheck(); 
    const displaySpan = document.querySelector("#eligibility");
    if (displaySpan) displaySpan.innerHTML = result1;
};

async function checkscore(selectedDept, score) {
    const checkscoreeli = departmentRegistry[selectedDept];
    const module = await checkscoreeli();
    const result2 = module.check(score); // Use the score passed in
    document.querySelector("#text").innerHTML = result2;
    console.log(result2);
};

document.querySelector("#btn").addEventListener("click", () => {
    // 1. Get the values FRESH every time the button is clicked
    const selectedDept = userSelection.value;
    const currentScore = Number(document.querySelector("#score").value);
    
    console.log("Checking for Dept:", selectedDept, "with Score:", currentScore);
    
    // 2. Now run the functions with the fresh data
    showeligibility(selectedDept);
    checkscore(selectedDept, currentScore);
});