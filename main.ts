import { mkdirSync, writeFileSync } from "node:fs";

// Opor Ayam — Javanese Coconut Chicken (serves 4).
// One concrete Indonesian recipe: exact amounts, clear steps,
// and the smell that pulls everyone to the table.
const recipe = `Opor Ayam — Javanese Coconut Chicken (serves 4)

The smell pulls everyone to the table: soft coconut milk, warm galangal, chicken so tender it slides off the bone.

Ingredients: 1 kg chicken, cut into 8 pieces; 500 ml thin coconut milk; 200 ml thick coconut milk; 2 bay leaves; 2 stalks lemongrass, bruised; 3 cm galangal, bruised; 1 tsp salt; 1 tsp palm sugar; 1 tbsp oil.

Spice paste: 6 shallots; 4 garlic cloves; 3 candlenuts; 1 tsp coriander; 1/2 tsp cumin; 1/2 tsp white pepper; 2 cm turmeric; 2 cm ginger.

Steps: 1) Blend the paste smooth. 2) Fry it in the oil over medium heat, 3 minutes, until fragrant and darkened. 3) Add the chicken; turn until coated and pale, about 4 minutes. 4) Pour in the thin coconut milk, bay, lemongrass and galangal; simmer gently 25 minutes — never a hard boil — until tender. 5) Stir in the thick coconut milk, salt and palm sugar; simmer 5 minutes more until silky and coating a spoon. 6) Rest 5 minutes. Serve hot with steamed rice and fried shallots.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
