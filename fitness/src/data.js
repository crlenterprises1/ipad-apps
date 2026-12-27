/* Ingredient: name, unit, kcal per unit, protein g per unit, aisle, tags. Typical values, so totals are estimates. */
var ING={
 egg:['Eggs','',72,6.3,'Dairy and eggs','eggs'],oats:['Rolled oats','cup',300,10,'Pantry','gluten'],milk:['Milk, 2%','cup',122,8,'Dairy and eggs','dairy'],
 yog:['Plain nonfat Greek yogurt','cup',130,23,'Dairy and eggs','dairy'],cot:['Low-fat cottage cheese','cup',180,24,'Dairy and eggs','dairy'],
 feta:['Feta','oz',75,4,'Dairy and eggs','dairy'],ched:['Cheddar','oz',115,7,'Dairy and eggs','dairy'],
 berry:['Berries, fresh or frozen','cup',70,1,'Fruit and vegetables',''],ban:['Bananas','',105,1.3,'Fruit and vegetables',''],apple:['Apples','',95,.5,'Fruit and vegetables',''],
 pb:['Peanut butter','tbsp',95,3.5,'Pantry','nuts'],alm:['Almonds','oz',164,6,'Pantry','nuts'],bread:['Whole wheat bread','slices',80,4,'Pantry','gluten'],
 tort:['Whole wheat tortillas, 8 in','',130,4,'Pantry','gluten'],corn_t:['Corn tortillas, 6 in','',55,1.4,'Pantry',''],
 chick:['Chicken breast','oz',34,6.4,'Meat and fish','meat'],turk:['Lean ground turkey','oz',42,5.3,'Meat and fish','meat'],beef:['Lean ground beef, 93%','oz',43,5.9,'Meat and fish','meat beef'],
 rot:['Cooked chicken, no skin','oz',46,8.2,'Meat and fish','meat'],turkd:['Low-salt sliced turkey','oz',30,5.5,'Meat and fish','meat'],
 salm:['Salmon','oz',55,5.8,'Meat and fish','meat fish'],shr:['Shrimp, peeled','oz',24,5.6,'Meat and fish','meat shellfish'],tuna:['Tuna in water, 5 oz cans','cans',120,26,'Pantry','meat fish'],cod:['Cod or other white fish','oz',23,5,'Meat and fish','meat fish'],
 tofu:['Firm tofu','oz',36,4,'Fruit and vegetables','soy'],bb:['Black beans, cooked','cup',220,14,'Pantry',''],cp:['Chickpeas, cooked','cup',270,14,'Pantry',''],len:['Lentils, cooked','cup',230,18,'Pantry',''],
 rice:['Brown rice, cooked','cup',215,5,'Pantry',''],quin:['Quinoa, cooked','cup',222,8,'Pantry',''],pasta:['Whole wheat pasta, dry','oz',100,4,'Pantry','gluten'],
 sweet:['Sweet potatoes','',110,2,'Fruit and vegetables',''],pot:['Potatoes','',160,4,'Fruit and vegetables',''],broc:['Broccoli','cup',31,2.6,'Fruit and vegetables',''],
 spin:['Spinach','cup',7,.9,'Fruit and vegetables',''],pep:['Bell peppers','',30,1,'Fruit and vegetables',''],on:['Onions','',44,1,'Fruit and vegetables',''],tom:['Tomatoes','',22,1,'Fruit and vegetables',''],
 car:['Carrots','cup',50,1,'Fruit and vegetables',''],cuc:['Cucumbers','',45,2,'Fruit and vegetables',''],zuc:['Zucchini','',33,2.4,'Fruit and vegetables',''],gb:['Green beans','cup',31,1.8,'Fruit and vegetables',''],
 greens:['Salad greens','cup',8,.6,'Fruit and vegetables',''],mush:['Mushrooms','cup',15,2,'Fruit and vegetables',''],slaw:['Cabbage slaw mix','cup',20,1,'Fruit and vegetables',''],avo:['Avocados','',240,3,'Fruit and vegetables',''],
 lem:['Lemons','',15,0,'Fruit and vegetables',''],gar:['Garlic cloves','',4,.2,'Fruit and vegetables',''],oil:['Olive oil','tbsp',119,0,'Pantry',''],hum:['Hummus','tbsp',35,1,'Fruit and vegetables',''],
 salsa:['Salsa','cup',72,3,'Pantry',''],soy:['Soy sauce','tbsp',9,1,'Pantry','soy gluten'],mar:['Marinara sauce','cup',100,3,'Pantry',''],broth:['Low-salt broth','cup',15,1,'Pantry',''],honey:['Honey','tbsp',64,0,'Pantry',''],
 chia:['Chia seeds','tbsp',60,2,'Pantry',''],veg:['Frozen mixed vegetables','cup',80,4,'Frozen',''],edam:['Edamame, shelled','cup',188,18,'Frozen','soy'],pop:['Air-popped popcorn','cups',31,1,'Pantry','']
};
/* Meal: type, name, minutes, one serving of ingredients, steps */
var MEALS={
 b1:['b','Berry protein oats',8,{oats:.5,milk:.75,yog:.5,berry:.75,chia:1},['Simmer the oats and milk for 5 minutes, stirring.','Take off the heat and stir in the yogurt and chia.','Top with berries.']],
 b2:['b','Veggie scramble on toast',10,{egg:2,cot:.25,spin:1,pep:.5,bread:1,oil:.5},['Soften the pepper in the oil for 3 minutes.','Add the spinach, then the eggs and cottage cheese.','Stir gently until set and pile onto toast.']],
 b3:['b','Greek yogurt bowl',5,{yog:1,berry:.75,ban:.5,alm:.5,honey:.5},['Spoon the yogurt into bowls.','Top with fruit, almonds and honey.']],
 b4:['b','Black bean breakfast tacos',12,{corn_t:2,egg:2,bb:.25,salsa:.25,avo:.25},['Warm the beans and tortillas.','Scramble the eggs.','Fill the tortillas and top with salsa and avocado.']],
 b5:['b','Peanut butter banana toast',5,{bread:2,pb:1.5,ban:.5,chia:.5},['Toast the bread.','Spread with peanut butter and top with banana and chia.']],
 b6:['b','Tofu veggie scramble',12,{tofu:6,spin:1,pep:.5,mush:.5,oil:.5,corn_t:2},['Crumble the tofu and brown it in the oil for 5 minutes.','Add the vegetables and cook for 4 minutes.','Season with pepper and a little turmeric. Serve in tortillas.']],
 b7:['b','Overnight oats with apple',5,{oats:.5,yog:.5,milk:.5,apple:.5,chia:1},['Stir everything except the apple together in a jar.','Chill overnight.','Top with chopped apple.']],
 b8:['b','Sweet potato and egg hash',18,{sweet:1,egg:2,on:.25,pep:.5,oil:.5},['Dice the sweet potato small and cook it in the oil, covered, for 10 minutes.','Add the onion and pepper for 4 minutes.','Crack in the eggs, cover, and cook until set.']],
 b9:['b','Quinoa fruit bowl',6,{quin:.75,berry:.75,ban:.5,chia:1.5,honey:.5},['Warm the cooked quinoa with a splash of water.','Top with fruit, chia and honey.']],
 b10:['b','Eggs, toast and berries',8,{egg:2,bread:1,berry:.5,oil:.25},['Fry or scramble the eggs in the oil.','Serve with toast and berries.']],
 b11:['b','Cottage cheese fruit bowl',2,{cot:1,berry:.75,alm:.5},['Spoon the cottage cheese into bowls and add the fruit and almonds.']],
 b12:['b','Banana berry tofu smoothie',4,{tofu:6,ban:1,berry:.75,chia:.5},['Blend everything with a cup of cold water until smooth.']],
 l1:['l','Chicken and hummus wrap',5,{tort:1,rot:3,hum:2,greens:1,cuc:.25,tom:.5},['Slice the cooked chicken.','Spread the hummus on the tortilla.','Add chicken and vegetables, and roll it up.']],
 l2:['l','Tuna and white potato salad',18,{tuna:1,pot:1,gb:1,greens:1,oil:.75,lem:.5},['Boil the diced potato for 10 minutes, adding the green beans for the last 3.','Drain and cool a little.','Toss with tuna, greens, oil and lemon.']],
 l3:['l','Chickpea crunch bowl',10,{cp:.75,quin:.5,cuc:.5,tom:1,feta:1,oil:.5,lem:.5},['Chop the cucumber and tomato.','Toss everything with oil and lemon.','Top with feta.']],
 l4:['l','Turkey taco bowl',15,{turk:4,rice:.5,bb:.25,salsa:.25,greens:2,avo:.25},['Brown the turkey with chili powder and cumin until it reaches 165°F.','Warm the rice and beans.','Build the bowls and top with salsa and avocado.']],
 l5:['l','Lentil vegetable soup',25,{len:.9,car:.5,on:.25,tom:1,spin:1,broth:1.5,oil:.5,bread:1},['Soften the onion and carrot in the oil for 5 minutes.','Add the tomato, broth and lentils. Simmer for 15 minutes.','Stir in the spinach. Serve with toast.']],
 l6:['l','Egg and avocado open sandwich',10,{bread:2,egg:2,avo:.25,tom:.5,greens:1},['Boil the eggs for 9 minutes, then cool and slice.','Mash the avocado on toast.','Top with egg, tomato and greens.']],
 l7:['l','Black bean sweet potato bowl',12,{sweet:1,bb:.75,slaw:1,salsa:.25,avo:.25},['Microwave the sweet potato for 6 to 8 minutes until soft.','Warm the beans.','Top with beans, slaw, salsa and avocado.']],
 l8:['l','Chicken quinoa salad',8,{rot:3,quin:.6,greens:2,cuc:.25,tom:1,oil:.5,lem:.5},['Slice the cooked chicken.','Toss the quinoa and vegetables with oil and lemon.','Lay the chicken on top.']],
 l9:['l','Cottage cheese loaded potato',10,{pot:1,cot:.75,broc:1,ched:.5},['Microwave the potato for 6 to 8 minutes until soft.','Steam the broccoli.','Split the potato and fill with cottage cheese, broccoli and cheddar.']],
 l10:['l','Turkey roll-up and apple',4,{tort:1,turkd:4,hum:2,greens:1,apple:.5},['Spread the hummus, add turkey and greens, and roll it up.','Slice the apple.']],
 l11:['l','Cottage cheese, tomato and toast',4,{cot:1,tom:1,cuc:.5,bread:1.5},['Chop the tomato and cucumber over the cottage cheese.','Add black pepper and serve with toast.']],
 l12:['l','Chicken salsa rice bowl',5,{rot:3.5,rice:.6,greens:2,salsa:.25,avo:.25},['Microwave a pouch of cooked rice.','Top with chicken, greens, salsa and avocado.']],
 l13:['l','Tuna avocado toast',5,{tuna:1,avo:.4,bread:2,tom:.5},['Mash the tuna with the avocado and pepper.','Pile onto toast with sliced tomato.']],
 l14:['l','Edamame quinoa bowl',6,{edam:.75,quin:.5,car:.5,cuc:.5,oil:.25},['Microwave the edamame and a pouch of cooked quinoa.','Toss with the vegetables and oil.']],
 l15:['l','Lentil salsa bowl',4,{len:.9,rice:.25,salsa:.25,greens:1,avo:.25},['Microwave canned lentils, drained, with a pouch of cooked rice.','Top with greens, salsa and avocado.']],
 d1:['d','Sheet pan chicken and vegetables',35,{chick:6,sweet:1,broc:1.5,on:.25,oil:.75},['Heat the oven to 425°F.','Toss the diced sweet potato with half the oil and roast for 10 minutes.','Add chicken, broccoli and onion with the rest of the oil. Roast for 18 minutes, until the chicken is 165°F.']],
 d2:['d','Lemon salmon, rice and green beans',22,{salm:5,rice:.6,gb:1.5,oil:.25,lem:.5},['Heat the oven to 400°F.','Bake the salmon with lemon for 12 to 15 minutes, to 145°F.','Steam the green beans and warm the rice.']],
 d3:['d','Turkey chili',35,{turk:4.5,bb:.5,tom:2,pep:.5,on:.5,broth:.5,oil:.25},['Brown the turkey with the onion and pepper.','Add tomato, broth, beans, chili powder and cumin.','Simmer for 25 minutes. It freezes well.']],
 d4:['d','Shrimp stir-fry',15,{shr:6,rice:.75,broc:1,pep:1,soy:1,gar:1,oil:.75},['Stir-fry the vegetables in half the oil for 4 minutes and set aside.','Cook the shrimp and garlic for 3 minutes, until pink.','Toss it all with the soy sauce and serve on rice.']],
 d5:['d','Lean beef and zucchini pasta',22,{beef:4,pasta:2,zuc:1,mar:.5,gar:1},['Boil the pasta.','Brown the beef to 160°F with the garlic, then add zucchini for 4 minutes.','Stir in the marinara and pasta.']],
 d6:['d','Chickpea spinach curry',22,{cp:.9,spin:2,tom:1.5,on:.5,gar:1,oil:.75,rice:.5},['Soften the onion and garlic in the oil with curry powder.','Add tomato and chickpeas and simmer for 12 minutes.','Stir in the spinach and serve with rice.']],
 d7:['d','Fish tacos with slaw',18,{cod:6,corn_t:3,slaw:1.5,avo:.25,salsa:.25,oil:.5,lem:.5},['Season the fish with chili powder and cook in the oil for 3 to 4 minutes a side, to 145°F.','Dress the slaw with lemon.','Fill warm tortillas and top with salsa and avocado.']],
 d8:['d','Tofu and vegetable stir-fry',20,{tofu:7,rice:.5,veg:1,soy:1,gar:1,oil:.5},['Press and cube the tofu. Brown it in the oil for 8 minutes.','Add vegetables and garlic for 5 minutes.','Stir in the soy sauce and serve on rice.']],
 d9:['d','Stuffed peppers',40,{pep:2,turk:4,rice:.5,mar:.5,on:.25,ched:.5},['Heat the oven to 375°F.','Brown the turkey and onion, then mix in the rice and marinara.','Fill halved peppers, top with cheese, and bake for 25 minutes.']],
 d10:['d','Lentil bolognese',25,{len:.8,pasta:2,mar:.75,mush:1,on:.25,oil:.25},['Soften the onion and mushrooms in the oil.','Add lentils and marinara and simmer for 10 minutes.','Serve over the cooked pasta.']],
 d11:['d','Chicken fajita bowl',20,{chick:5,pep:1,on:.5,rice:.5,bb:.25,salsa:.25,oil:.5},['Cook sliced chicken in the oil with cumin and chili powder to 165°F.','Add the peppers and onion for 5 minutes.','Serve over rice and beans with salsa.']],
 d12:['d','Black bean vegetable chili',30,{bb:1,tom:2,pep:1,on:.5,car:.5,oil:.5,broth:.5,corn_t:1},['Soften the onion, pepper and carrot in the oil.','Add tomato, beans, broth, chili powder and cumin.','Simmer for 20 minutes. Serve with a warm tortilla.']],
 e1:['d','Rotisserie chicken plate',10,{rot:4,sweet:1,broc:1.5,oil:.5},['Microwave the sweet potatoes for 6 to 8 minutes until soft.','Steam the broccoli in its bag and toss with the oil.','Add the cooked chicken.']],
 e2:['d','10 minute shrimp rice bowl',10,{shr:6,rice:.75,veg:1,soy:1,oil:.5},['Cook the shrimp in the oil for 3 to 4 minutes, until pink.','Microwave the vegetables and a pouch of cooked rice.','Serve the shrimp on top with the soy sauce.']],
 e3:['d','Quick turkey taco plate',12,{turk:5,bb:.4,salsa:.25,greens:2,corn_t:2},['Brown the turkey with taco spices until it reaches 165°F.','Warm the canned beans and tortillas.','Plate it up with greens and salsa.']],
 e4:['d','No-cook tuna chickpea bowl',7,{tuna:1,cp:.5,cuc:.5,tom:1,greens:2,oil:.75},['Drain the tuna and canned chickpeas.','Chop the vegetables and toss it all with the oil.']],
 e5:['d','Pan salmon, potato and green beans',12,{salm:5,pot:.75,gb:1.5,lem:.5,oil:.25},['Microwave the potatoes for 6 to 8 minutes until soft.','Pan-cook the salmon in the oil for 4 minutes a side, to 145°F.','Steam the green beans in their bag. Finish with lemon.']],
 e6:['d','Eggs and beans tortilla plate',10,{egg:3,bb:.4,corn_t:2,salsa:.25,spin:1},['Scramble the eggs with the spinach.','Warm the canned beans and tortillas.','Top with salsa.']],
 e7:['d','Tofu edamame rice bowl',10,{tofu:6,edam:.4,rice:.5,slaw:1,soy:1},['Cube ready-baked or firm tofu and warm it in a pan for 5 minutes.','Microwave the edamame and a pouch of cooked rice.','Top with slaw and soy sauce.']],
 e8:['d','Warm lentil tomato bowl',7,{len:1,quin:.5,tom:1,spin:2,oil:.5},['Microwave canned lentils, drained, with a pouch of cooked quinoa.','Stir in the spinach until it wilts, then the tomato and oil.']],
 e9:['d','No-cook chicken hummus plate',5,{rot:4,hum:3,cuc:.5,tom:1,tort:1},['Slice the vegetables.','Plate everything and eat it with the warm tortilla.']],
 e10:['d','Black bean loaded potato',10,{pot:1,bb:.75,salsa:.25,greens:1,avo:.25},['Microwave the potatoes for 6 to 8 minutes until soft.','Warm the canned beans.','Split the potatoes and fill with beans, salsa, greens and avocado.']],
 s1:['s','Apple and peanut butter',2,{apple:1,pb:1},['Slice the apple and dip.']],
 s2:['s','Cottage cheese and berries',2,{cot:.75,berry:.5},['Spoon and eat.']],
 s3:['s','Edamame',5,{edam:.75},['Steam or microwave, then add a pinch of salt.']],
 s4:['s','Carrots, cucumber and hummus',4,{car:1,cuc:.5,hum:3},['Slice and dip.']],
 s5:['s','Two boiled eggs and a tomato',10,{egg:2,tom:1},['Boil the eggs for 9 minutes and cool.']],
 s6:['s','Yogurt with honey',2,{yog:.75,honey:.5},['Stir together.']],
 s7:['s','Banana and almonds',1,{ban:1,alm:.5},['Grab and go.']],
 s8:['s','Popcorn and an apple',4,{pop:3,apple:1},['Pop the corn without oil.']],
 s9:['s','Roasted chickpeas',30,{cp:.5,oil:.25},['Dry the chickpeas and toss with oil and paprika.','Roast at 400°F for 25 minutes until crisp.']]
};
var MEAL_T={b:'Breakfast',l:'Lunch',d:'Dinner',s:'Snack'};
var AVOID={dairy:'Dairy',eggs:'Eggs',nuts:'Nuts and peanuts',gluten:'Gluten',soy:'Soy',fish:'Fish',shellfish:'Shellfish',beef:'Beef',meat:'All meat and fish'};
var HABITS=[['w','Water','6 to 8 glasses'],['m','Moved','20 minutes, any kind'],['v','Vegetables','2 or more servings'],['p','Protein','With every meal'],['z','Sleep','7 hours or more']];
var NOTES=['Ten minutes counts. Start small and see how you feel.','Missed yesterday? Today is the only one that matters.','Put your workout clothes out tonight.','Cook once, eat twice. Make extra dinner for lunch.',
'Take the walk together. It is the best part of the day.','Strong is built in the last few easy-looking weeks.','You do not have to feel like it. You only have to start.','Add one more vegetable than you did yesterday.',
'Ask your teammate how their week is going.','The scale jumps around daily. Watch the trend line.','Rest is when your muscles rebuild. Take it seriously.','A slower rep is a stronger rep.','Fill your water bottles before you sit down.','Two people who show up beat one perfect plan.'];
/* grams in one unit, for the kitchen scale. Meat and fish marked raw are weighed before cooking. */
var GR={egg:50,oats:80,milk:244,yog:227,cot:226,feta:28,ched:28,berry:145,ban:118,apple:182,pb:16,alm:28,bread:32,tort:45,corn_t:26,chick:28.35,rot:28.35,turkd:28.35,turk:28.35,beef:28.35,salm:28.35,shr:28.35,tuna:113,cod:28.35,
 tofu:28.35,bb:172,cp:164,len:198,rice:195,quin:185,pasta:28.35,sweet:130,pot:173,broc:91,spin:30,pep:119,on:110,tom:123,car:128,cuc:300,zuc:196,gb:100,greens:47,mush:70,slaw:70,avo:150,lem:48,gar:3,oil:13.5,hum:15,salsa:260,soy:16,mar:250,broth:240,honey:21,chia:12,veg:130,edam:155,pop:8};
var RAW={chick:1,turk:1,beef:1,salm:1,shr:1,cod:1};
/* protein foods grow with the protein goal, energy foods with the calorie goal, everything else stays put */
var PF='egg yog cot chick rot turkd turk beef salm shr tuna cod tofu edam'.split(' '),EF='oats milk ban apple berry pb alm bread tort corn_t bb cp len rice quin pasta sweet pot avo hum chia feta ched pop'.split(' ');
/* dishes cooked in one pot or pan, shared out by weight */
var MIX={b2:1,b6:1,b8:1,l5:1,d3:1,d4:1,d5:1,d6:1,d8:1,d9:1,d10:1,d12:1,s9:1};
