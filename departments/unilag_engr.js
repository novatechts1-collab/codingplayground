

export default function runEngineering(userData) {
  const requiredSubjects = ["maths", "english"];
  const userSubjects = subjectData;
  const isEligible = requiredSubjects.every(subject => 
    subjectData.includes(subject)
  );
  return isEligible;
}