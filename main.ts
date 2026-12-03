// Smoky Miso-Butter Fried Rice — make.fun program/v1 entry.
// Writes one complete fried rice recipe (1-1000 chars) to /output/entry.txt.
// Node 22, stdlib only, fully deterministic: the same text every run.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE: string = `SMOKY MISO-BUTTER FRIED RICE - serves 2
RICE: 2 cups cold day-old jasmine rice. SAUCE: 1 tbsp white miso, 1 tbsp soy sauce, 1 tsp kecap manis, 1 tsp sesame oil. PROTEIN: 150g prawns. VEG: 1/2 cup peas, 2 spring onions. EGG: 2 eggs, beaten. AROMATICS: 3 garlic cloves; 1 tsp ginger, grated.
1. High heat: melt 1 tbsp butter, stir in miso 30 sec for deep savoury depth.
2. Fry prawns 2 min; set aside.
3. 1 tbsp oil, fry garlic and ginger 30 sec. Add rice, press flat, leave 1 min to char, toss.
4. Pour sauce round the wok hot edge, toss 2 min till glossy.
5. Push rice aside, scramble egg 30 sec, fold in. Return prawns, peas, onions; toss 1 min. Top with chilli crisp.
VARIATIONS: (a) smoked tofu + mushrooms for prawns; (b) 2 tbsp kimchi + 1 tsp gochujang for a Korean turn.
TIPS: (1) cold day-old rice only - fresh rice steams and clumps. (2) let rice sit to catch wok char; stirring kills the smoke. (3) sauce on the hot edge, never on the rice, so it caramelises not sogs.`;

// The gate counts characters, so write the text exactly, no trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} chars)`);
