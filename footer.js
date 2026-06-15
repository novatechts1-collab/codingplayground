const school = document.querySelector("#school").value;
const dept = document.querySelector("#dept").value;
const subject = document.querySelectorAll(".subject");
const selectedSubjects = Array.from(subject).map(subject => subject.value);
const toStringSub = JSON.stringify(selectedSubjects);
const subjectData = JSON.parse(toStringSub);
console.log(subjectData, school, dept);
const btn = document.querySelector("#btn")
 btn.addEventListener("click",() => {

 })