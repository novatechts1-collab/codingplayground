import { checkUnilagEngineering } from "./departments/unilag_engr";
import { checkUnilagLaw } from "./departments/unilag_law";
import { checkUiLaw } from "./departments/ui_law";
import { checkUiEngineering } from "./departments/ui_engr";

import { calculateUnilagAggregate } from "./schools/unilag";
import { calculateUiAggregate } from "./schools/ui";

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