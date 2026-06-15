import { checkUnilagEngineering } from "./departments/unilag_engr.js";
import { checkUnilagLaw } from "./departments/unilag_law.js";
import { checkUiLaw } from "./departments/ui_law.js";
import { checkUiEngineering } from "./departments/ui_engr.js";

import { calculateUnilagAggregate } from "./schools/unilag.js";
import { calculateUiAggregate } from "./schools/ui.js";

export const deptRegistry = {
  "unilag_engineering": checkUnilagEngineering,
  "unilag_law": checkUnilagLaw,
  "ui_engineering": checkUiEngineering,
  "ui_law": checkUiLaw
};
 export const schoolRegistry = {
  "unilag": calculateUnilagAggregate,
  "ui": calculateUiAggregate
 }