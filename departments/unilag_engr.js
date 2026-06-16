export const checkUnilagEngineering = (userData) => {
  const requiredSubjects = ["math", "eng"];
  const isEligible = requiredSubjects.every(subject => 
    userData.includes(subject)
  );
  return isEligible;
};