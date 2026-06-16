import { deptRegistry} from "./registry.js";
const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {

  const school = document.querySelector("#school").value;
  const dept = document.querySelector("#dept").value;
  const subject = document.querySelectorAll(".subjects");
  const selectedSubjects = Array.from(subject).map(subject => subject.value);
  const toStringSub = JSON.stringify(selectedSubjects);
  const subjectData = JSON.parse(toStringSub);

  console.log(subjectData, school, dept);
  const key = `${school}_${dept}`;
  console.log(key);
  if(deptRegistry[key]){
    const isAllRight = deptRegistry[key](subjectData);
    console.log(isAllRight)
    if (isAllRight) {
      console.log("Subject Combo is right")
    }
    else {
      console.log("Subject Combo is wrong")
    }
  }
})