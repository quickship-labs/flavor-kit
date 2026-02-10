export interface CookingTechnique {
  slug: string;
  name: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  steps: string[];
  tips: string[];
  bestFor: string[];
  relatedSlugs: string[];
}

export const techniques: CookingTechnique[] = [
  {
    slug: 'knife-skills',
    name: 'Knife Skills',
    description: 'Master the fundamental knife techniques that form the backbone of every great cook\'s repertoire. Proper knife skills speed up prep, improve presentation, and make cooking safer.',
    difficulty: 'beginner',
    steps: [
      'Choose the right knife for the task: a chef\'s knife for most chopping, a paring knife for detail work, and a serrated knife for bread and tomatoes.',
      'Grip the knife with a pinch grip by holding the blade just above the handle between your thumb and index finger, with your remaining fingers wrapped around the handle.',
      'Use a claw grip on the food: tuck your fingertips under and press the flat side of the blade against your knuckles to guide each cut safely.',
      'Practice the rock chop by keeping the tip of the knife on the cutting board and rocking the blade up and down through the ingredient.',
      'Learn the basic cuts: rough chop (irregular pieces), dice (uniform cubes), mince (very fine pieces), julienne (thin matchsticks), and chiffonade (thin ribbons of herbs or leafy greens).',
      'Keep your knife sharp using a honing steel before each use and a whetstone or professional sharpening service periodically.',
    ],
    tips: [
      'A sharp knife is safer than a dull one because it requires less force and is less likely to slip.',
      'Let the weight of the knife do the work rather than pressing down hard.',
      'Cut ingredients into uniform sizes so they cook evenly.',
      'Stabilize round vegetables by slicing a thin piece off one side to create a flat base before cutting.',
      'Keep a damp towel under your cutting board to prevent it from sliding.',
    ],
    bestFor: [
      'Preparing vegetables and herbs efficiently',
      'Achieving consistent, even cuts for uniform cooking',
      'Improving kitchen speed and confidence',
      'Creating attractive plating and presentation',
    ],
    relatedSlugs: ['sauteing', 'roasting', 'food-safety'],
  },
  {
    slug: 'sauteing',
    name: 'Sauteing',
    description: 'Sauteing uses high heat and a small amount of fat to cook food quickly in a skillet or saute pan. The word comes from the French "sauter," meaning to jump, describing how food moves in the pan.',
    difficulty: 'beginner',
    steps: [
      'Select a wide, flat-bottomed skillet or saute pan that gives your ingredients room to spread out in a single layer without crowding.',
      'Heat the pan over medium-high heat for 1-2 minutes before adding oil. The pan should be hot enough that a drop of water sizzles and evaporates on contact.',
      'Add a high-smoke-point oil (such as canola, grapeseed, or avocado oil) and swirl to coat the bottom of the pan evenly.',
      'Pat your ingredients dry with paper towels before adding them to the hot pan. Moisture causes steaming instead of browning.',
      'Add food to the pan in a single layer, leaving space between pieces. Cook in batches if necessary to avoid overcrowding.',
      'Resist the urge to move the food constantly. Let it sit undisturbed for 1-2 minutes to develop a golden sear, then toss or flip.',
      'Season toward the end of cooking and finish with aromatics like garlic, fresh herbs, or a splash of acid such as lemon juice or vinegar.',
    ],
    tips: [
      'Overcrowding the pan is the most common mistake — it causes food to steam rather than brown.',
      'Bring refrigerated proteins to room temperature for 15 minutes before sauteing for more even cooking.',
      'Deglaze the pan after cooking with wine, broth, or lemon juice to capture all the flavorful browned bits (fond) stuck to the bottom.',
      'Use a combination of butter and oil: oil raises the smoke point while butter adds flavor.',
    ],
    bestFor: [
      'Thinly sliced or diced vegetables',
      'Boneless chicken breasts, fish fillets, and shrimp',
      'Mushrooms and leafy greens',
      'Quick pan sauces built from drippings',
    ],
    relatedSlugs: ['knife-skills', 'roasting', 'grilling'],
  },
  {
    slug: 'roasting',
    name: 'Roasting',
    description: 'Roasting uses dry, indirect heat in the oven to cook food evenly and develop deep, caramelized flavors. It is one of the most hands-off cooking methods and works beautifully for vegetables, meats, and poultry.',
    difficulty: 'beginner',
    steps: [
      'Preheat your oven fully before placing food inside. Most roasting happens between 375 and 450 degrees Fahrenheit depending on the ingredient.',
      'Pat proteins dry and season generously with salt, pepper, and any desired herbs or spices. For vegetables, toss evenly with oil and seasoning.',
      'Arrange food on a rimmed sheet pan or in a roasting pan in a single layer with space between pieces to allow hot air to circulate.',
      'Place the pan in the center of the oven for the most even heat distribution.',
      'Roast without opening the oven door frequently. Check doneness periodically using a timer and an instant-read thermometer for proteins.',
      'Let roasted meats rest for 5-15 minutes after removing from the oven. This allows juices to redistribute for a moister result.',
    ],
    tips: [
      'Line your sheet pan with parchment paper or foil for easier cleanup and to prevent sticking.',
      'Elevate large roasts on a wire rack set inside the pan so heat circulates underneath for an even crust.',
      'Toss vegetables with just enough oil to coat — too much oil makes them greasy rather than crispy.',
      'Cut vegetables into similar-sized pieces so they finish cooking at the same time.',
      'For extra caramelization, start at a higher temperature (425-450 F) for the first 15 minutes, then lower to finish cooking through.',
    ],
    bestFor: [
      'Whole chickens, turkey, and large cuts of beef or pork',
      'Root vegetables like potatoes, carrots, and beets',
      'Cruciferous vegetables like broccoli, cauliflower, and Brussels sprouts',
    ],
    relatedSlugs: ['braising', 'grilling', 'baking-basics'],
  },
  {
    slug: 'braising',
    name: 'Braising',
    description: 'Braising combines searing and slow, moist cooking in a covered pot with liquid. This technique transforms tough, inexpensive cuts of meat into tender, deeply flavorful dishes.',
    difficulty: 'intermediate',
    steps: [
      'Choose a tough, collagen-rich cut of meat such as chuck roast, short ribs, pork shoulder, or lamb shanks. These cuts become tender and silky after long braising.',
      'Season the meat generously with salt and pepper. Sear it in a hot Dutch oven or heavy-bottomed pot with oil until deeply browned on all sides, then remove and set aside.',
      'In the same pot, saute aromatic vegetables (onions, carrots, celery, garlic) until softened and lightly browned.',
      'Deglaze the pot with wine, broth, or another flavorful liquid, scraping up the browned bits from the bottom with a wooden spoon.',
      'Return the seared meat to the pot and add enough braising liquid (broth, wine, beer, or a combination) to come about halfway up the sides of the meat. Do not submerge it completely.',
      'Bring the liquid to a gentle simmer, then cover the pot with a tight-fitting lid and transfer to an oven preheated to 300-325 degrees Fahrenheit.',
      'Braise for 2-4 hours (depending on the cut and size) until the meat is fork-tender and pulls apart easily. Skim excess fat from the surface before serving.',
    ],
    tips: [
      'Do not skip the searing step — it builds a deep, complex flavor foundation through the Maillard reaction.',
      'Low and slow is the key. Too high a temperature will make the meat tough rather than tender.',
      'Braised dishes almost always taste better the next day after the flavors meld overnight in the refrigerator.',
      'Use a Dutch oven with a heavy lid that traps steam and maintains an even temperature.',
      'The braising liquid can be reduced on the stovetop after cooking to create a concentrated sauce.',
    ],
    bestFor: [
      'Tough, economical cuts of beef, pork, and lamb',
      'Stews, pot roasts, and osso buco',
      'Make-ahead meals that reheat beautifully',
    ],
    relatedSlugs: ['roasting', 'sauteing', 'food-safety'],
  },
  {
    slug: 'grilling',
    name: 'Grilling',
    description: 'Grilling cooks food over direct, high radiant heat from below, producing characteristic char marks, smoky flavor, and a delicious crust. It works for everything from steaks and burgers to vegetables and fruit.',
    difficulty: 'intermediate',
    steps: [
      'Clean and oil the grill grates before cooking. Heat a gas grill to high or let charcoal burn until covered with white ash.',
      'Set up two heat zones: a direct high-heat zone for searing and an indirect lower-heat zone for cooking food through without burning.',
      'Bring proteins to room temperature for 15-20 minutes before grilling. Season or marinate as desired.',
      'Place food on the hot, oiled grates and resist the urge to move it for the first 2-3 minutes. A proper sear will release naturally from the grates.',
      'Flip food only once for most items. Use a spatula for burgers and fish, and tongs for steaks, chicken, and vegetables.',
      'Use an instant-read thermometer to check doneness: 145 F for beef (medium), 165 F for chicken, 145 F for pork.',
      'Rest grilled meats for 5-10 minutes after removing from the heat. This allows the juices to settle and the temperature to equalize.',
    ],
    tips: [
      'Keep the lid closed as much as possible to maintain consistent heat and capture smoky flavor.',
      'Avoid pressing down on burgers or steaks with a spatula — this squeezes out flavorful juices.',
      'Thread small or delicate items onto skewers or use a grill basket to prevent them from falling through the grates.',
      'Add wood chips (soaked in water for 30 minutes) to charcoal for extra smoky flavor.',
      'Let flare-ups die down naturally by moving food to the indirect zone rather than spraying water.',
    ],
    bestFor: [
      'Steaks, burgers, chops, and sausages',
      'Bone-in chicken pieces and whole spatchcocked poultry',
      'Firm vegetables like corn, zucchini, peppers, and onion slices',
      'Stone fruits like peaches and pineapple for a caramelized dessert',
    ],
    relatedSlugs: ['sauteing', 'roasting', 'food-safety'],
  },
  {
    slug: 'baking-basics',
    name: 'Baking Basics',
    description: 'Baking is the science of cooking with dry heat in an oven, where precision in measurement and temperature is critical. Understanding the basics unlocks everything from simple cookies to artisan breads.',
    difficulty: 'beginner',
    steps: [
      'Read the entire recipe from start to finish before you begin. Gather and measure all ingredients (mise en place) so nothing is forgotten mid-process.',
      'Use proper measuring tools: dry measuring cups for flour and sugar (leveled with a knife), and liquid measuring cups (glass or plastic with a pour spout) for liquids.',
      'Understand the role of each ingredient: flour provides structure, fat provides tenderness and flavor, eggs provide binding and leavening, sugar adds sweetness and browning, and leaveners (baking soda/powder or yeast) create rise.',
      'Preheat your oven for at least 15 minutes. Use an oven thermometer to verify accuracy since many ovens run 25 degrees or more off the dial setting.',
      'Mix batters and doughs only until the ingredients are just combined. Over-mixing develops excess gluten, leading to tough baked goods.',
      'Position oven racks in the center for even baking. Rotate pans halfway through baking for consistent browning.',
      'Test for doneness using the appropriate method: a toothpick inserted in the center for cakes and muffins (it should come out clean), a golden color and firm edges for cookies, and a hollow thump on the bottom for bread.',
    ],
    tips: [
      'Measure flour by spooning it into the cup and leveling off — never scoop directly from the bag, which packs the flour and adds too much.',
      'Use room-temperature eggs and butter for most recipes. They incorporate more evenly and create better structure.',
      'Invest in an oven thermometer. A ten-degree difference can mean the difference between perfectly golden and burnt.',
      'Chill cookie dough for 30 minutes before baking for thicker, chewier results.',
    ],
    bestFor: [
      'Cookies, cakes, muffins, and quick breads',
      'Yeast breads, rolls, and pizza dough',
      'Pastries, pies, and tarts',
    ],
    relatedSlugs: ['roasting', 'food-safety', 'knife-skills'],
  },
  {
    slug: 'sous-vide',
    name: 'Sous Vide',
    description: 'Sous vide (French for "under vacuum") cooks food sealed in airtight bags submerged in a precisely temperature-controlled water bath. It delivers unmatched consistency and edge-to-edge doneness that is nearly impossible with traditional methods.',
    difficulty: 'advanced',
    steps: [
      'Set up your sous vide immersion circulator in a large pot or container filled with water. Set the target temperature based on your ingredient and desired doneness.',
      'Season the food with salt, pepper, herbs, garlic, or marinades and seal it in a food-safe plastic bag using a vacuum sealer or the water displacement method (slowly lowering a zip-lock bag into water to push out air before sealing).',
      'Once the water reaches the target temperature, submerge the sealed bags fully. Use a clip or weight to keep bags from floating.',
      'Cook for the recommended time. Unlike traditional cooking, sous vide is forgiving — most proteins have a wide window (e.g., a steak can hold for 1-4 hours without overcooking).',
      'Remove the food from the bag and pat dry thoroughly with paper towels. Moisture on the surface prevents a good sear.',
      'Finish with a quick, high-heat sear in a cast iron skillet with oil and butter for 45-60 seconds per side to create a flavorful crust.',
    ],
    tips: [
      'Common temperatures: steak medium-rare 130 F, chicken breast 150 F, pork chop 140 F, eggs 167 F for jammy yolks.',
      'The water displacement method works nearly as well as a vacuum sealer for most home cooks.',
      'Do not overcrowd the water bath. Bags need water circulating around them for even cooking.',
      'Add aromatics like rosemary, thyme, and garlic to the bag, but avoid raw garlic in long cooks (over 4 hours) as it can develop off-flavors.',
      'Sous vide is especially powerful for proteins that are easy to overcook by traditional methods, such as chicken breast and pork tenderloin.',
    ],
    bestFor: [
      'Steaks cooked to a perfect, edge-to-edge medium-rare',
      'Chicken breasts that stay juicy and never dry out',
      'Pork chops, tenderloin, and ribs',
      'Eggs with precisely set yolks and whites',
    ],
    relatedSlugs: ['sauteing', 'grilling', 'food-safety'],
  },
  {
    slug: 'fermenting',
    name: 'Fermenting',
    description: 'Fermentation uses beneficial bacteria and yeasts to transform foods, developing complex flavors and improving preservation and nutritional value. From sauerkraut to kimchi to yogurt, fermented foods have been staples of kitchens worldwide for thousands of years.',
    difficulty: 'advanced',
    steps: [
      'Start with clean, non-reactive equipment. Use glass jars, ceramic crocks, or food-grade plastic containers. Avoid metal, which can react with the acidic environment.',
      'Prepare your vegetables by washing, trimming, and cutting them into the desired size. For cabbage-based ferments (sauerkraut, kimchi), shred or chop the cabbage.',
      'Create a brine by mixing non-iodized salt with the vegetables. For sauerkraut, use about 2% salt by weight of the cabbage. For brine-submerged ferments (pickles), dissolve 3-5% salt in water.',
      'Pack the salted vegetables tightly into your fermentation vessel, pressing down firmly to release liquid. The vegetables must be fully submerged beneath the brine to prevent mold.',
      'Use a weight (a small plate, glass weight, or water-filled bag) to keep the vegetables submerged below the brine surface. Cover loosely with a lid or cloth to allow gases to escape.',
      'Store at room temperature (60-75 F) away from direct sunlight. Check daily, pressing vegetables back under the brine and skimming any surface scum.',
      'Taste after 3-5 days. Fermentation can take anywhere from 5 days to several weeks depending on temperature and desired tanginess. Refrigerate when it reaches your preferred flavor.',
    ],
    tips: [
      'Use non-iodized salt (sea salt, kosher salt, or pickling salt). Iodine can inhibit beneficial bacteria.',
      'Temperature matters: warmer environments ferment faster with tangier results; cooler environments produce a slower, more complex ferment.',
      'Bubbling during the first few days is normal and a sign that fermentation is active.',
      'If you see mold on the surface, skim it off. As long as the vegetables below the brine smell and taste sour rather than rotten, they are safe.',
      'Start simple with sauerkraut or lacto-fermented pickles before moving on to kimchi, kombucha, or miso.',
    ],
    bestFor: [
      'Sauerkraut, kimchi, and fermented hot sauces',
      'Lacto-fermented pickles and vegetables',
      'Yogurt, kefir, and cultured dairy',
    ],
    relatedSlugs: ['food-safety', 'knife-skills', 'braising'],
  },
  {
    slug: 'food-safety',
    name: 'Food Safety',
    description: 'Understanding food safety fundamentals protects you and your family from foodborne illness. Proper handling, storage, and cooking temperatures are essential knowledge for every cook.',
    difficulty: 'beginner',
    steps: [
      'Wash your hands thoroughly with soap and warm water for at least 20 seconds before and after handling food, especially raw meat, poultry, and eggs.',
      'Prevent cross-contamination by using separate cutting boards for raw meat and ready-to-eat foods. Never place cooked food on a plate that held raw meat without washing it first.',
      'Store raw meats on the lowest shelf of the refrigerator to prevent juices from dripping onto other foods. Keep your refrigerator at 40 F (4 C) or below.',
      'Thaw frozen food safely in the refrigerator (not on the counter), under cold running water, or in the microwave if cooking immediately. Never thaw at room temperature.',
      'Cook proteins to safe internal temperatures using an instant-read thermometer: poultry 165 F, ground meat 160 F, beef/pork/lamb steaks and chops 145 F, fish 145 F.',
      'Follow the two-hour rule: do not leave perishable food at room temperature for more than two hours (one hour if the ambient temperature is above 90 F).',
      'Refrigerate leftovers promptly in shallow containers to cool them quickly. Use or freeze leftovers within 3-4 days.',
    ],
    tips: [
      'When in doubt, throw it out. The cost of discarded food is always less than the cost of foodborne illness.',
      'An instant-read thermometer is the single most important food safety tool in your kitchen. Color and texture are not reliable indicators of doneness.',
      'Marinate food in the refrigerator, never on the counter. Discard used marinades that contacted raw meat, or boil for at least one minute before using as a sauce.',
      'Wash produce under running water before eating or cooking, even if you plan to peel it.',
    ],
    bestFor: [
      'Handling and preparing raw meats, poultry, and seafood',
      'Storing and reheating leftovers safely',
      'Packing lunches and transporting food for picnics or potlucks',
      'Understanding expiration dates and shelf life',
    ],
    relatedSlugs: ['knife-skills', 'sauteing', 'grilling'],
  },
];

export function getTechniqueBySlug(slug: string): CookingTechnique | undefined {
  return techniques.find((t) => t.slug === slug);
}

export function getAllTechniqueSlugs(): string[] {
  return techniques.map((t) => t.slug);
}
