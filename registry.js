export const departmentRegistry = {
  "comp-eng": () => import("./engr.js"),
  "science": () => import("./sci.js")
};