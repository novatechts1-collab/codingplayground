export const checkUnilagLaw = (userData) => {
   const requiredSubjects = ["geo", "crk"];
  const isEligible = requiredSubjects.every(subject => 
    userData.includes(subject)
  );
  return isEligible;
};