export interface Substitute {
  name: string;
  ratio: string;
  bestFor: string[];
  notes: string;
}

export interface Substitution {
  slug: string;
  ingredient: string;
  category: 'dairy' | 'eggs' | 'baking' | 'sweeteners' | 'pantry';
  description: string;
  substitutes: Substitute[];
  tips: string[];
  relatedSlugs: string[];
}

export const substitutions: Substitution[] = [
  {
    slug: 'eggs',
    ingredient: 'Eggs',
    category: 'eggs',
    description: 'Common egg substitutes for baking and cooking. One large egg equals about 3 tablespoons of liquid.',
    substitutes: [
      { name: 'Flax egg', ratio: '1 tbsp ground flaxseed + 3 tbsp water per egg', bestFor: ['muffins', 'pancakes', 'cookies'], notes: 'Let sit 5 minutes until gel-like. Adds a slightly nutty flavor.' },
      { name: 'Chia egg', ratio: '1 tbsp chia seeds + 3 tbsp water per egg', bestFor: ['muffins', 'quick breads', 'cookies'], notes: 'Let sit 5 minutes. Similar to flax egg but neutral flavor.' },
      { name: 'Mashed banana', ratio: '1/4 cup per egg', bestFor: ['pancakes', 'muffins', 'quick breads'], notes: 'Adds banana flavor and sweetness. Best in sweet baked goods.' },
      { name: 'Applesauce', ratio: '1/4 cup per egg', bestFor: ['cakes', 'muffins', 'brownies'], notes: 'Use unsweetened. Adds moisture and mild sweetness.' },
      { name: 'Silken tofu', ratio: '1/4 cup blended per egg', bestFor: ['dense cakes', 'brownies', 'custards'], notes: 'Blend until smooth. Neutral flavor, adds density.' },
      { name: 'Commercial egg replacer', ratio: 'Follow package directions', bestFor: ['cakes', 'cookies', 'muffins'], notes: 'Bob\'s Red Mill or JUST Egg are popular options.' },
    ],
    tips: [
      'For binding: use flax or chia eggs',
      'For moisture: use applesauce or banana',
      'For leavening: use 1 tsp baking soda + 1 tbsp vinegar per egg',
      'Egg substitutes work best when a recipe calls for 1-2 eggs',
      'Recipes relying on eggs for structure (soufflé, meringue) are harder to substitute',
    ],
    relatedSlugs: ['butter', 'milk', 'baking-powder'],
  },
  {
    slug: 'butter',
    ingredient: 'Butter',
    category: 'dairy',
    description: 'Butter alternatives for baking and cooking. Choose based on whether flavor or texture matters most.',
    substitutes: [
      { name: 'Coconut oil', ratio: '1:1', bestFor: ['baking', 'sautéing', 'frying'], notes: 'Use refined for neutral flavor, virgin for coconut taste. Solid at room temperature.' },
      { name: 'Olive oil', ratio: '3/4 cup oil per 1 cup butter', bestFor: ['sautéing', 'roasting', 'savory baking'], notes: 'Adds fruity flavor. Best for savory dishes and some cakes.' },
      { name: 'Vegetable oil', ratio: '3/4 cup oil per 1 cup butter', bestFor: ['cakes', 'muffins', 'frying'], notes: 'Neutral flavor. Won\'t give flaky texture in pastry.' },
      { name: 'Applesauce', ratio: '1/2 cup per 1 cup butter', bestFor: ['muffins', 'cakes', 'quick breads'], notes: 'Reduces fat significantly. Use unsweetened. Adds moisture.' },
      { name: 'Greek yogurt', ratio: '1/2 cup per 1 cup butter', bestFor: ['muffins', 'cakes', 'biscuits'], notes: 'Adds tanginess and protein. Keeps baked goods moist.' },
      { name: 'Vegan butter', ratio: '1:1', bestFor: ['any recipe calling for butter'], notes: 'Closest substitute in flavor and behavior. Look for brands with no trans fats.' },
    ],
    tips: [
      'For flaky pastry, only solid fats (coconut oil, vegan butter) work well',
      'Oil-based substitutes make moister but denser baked goods',
      'Butter adds flavor — consider adding a pinch of salt with neutral substitutes',
      'For toast and spreading, vegan butter or olive oil are best',
    ],
    relatedSlugs: ['milk', 'eggs', 'heavy-cream'],
  },
  {
    slug: 'milk',
    ingredient: 'Milk',
    category: 'dairy',
    description: 'Dairy-free and alternative milk options for cooking and baking.',
    substitutes: [
      { name: 'Oat milk', ratio: '1:1', bestFor: ['baking', 'cereal', 'coffee', 'sauces'], notes: 'Creamy texture, slightly sweet. Best all-around dairy milk substitute.' },
      { name: 'Almond milk', ratio: '1:1', bestFor: ['baking', 'smoothies', 'cereal'], notes: 'Thinner than dairy milk. Unsweetened for savory dishes.' },
      { name: 'Soy milk', ratio: '1:1', bestFor: ['baking', 'cooking', 'sauces'], notes: 'Highest protein of plant milks. Curdles in acidic recipes like buttermilk.' },
      { name: 'Coconut milk (carton)', ratio: '1:1', bestFor: ['baking', 'curries', 'smoothies'], notes: 'Light coconut flavor. Canned coconut milk is much thicker.' },
      { name: 'Water + butter', ratio: '1 cup water + 1 tbsp butter per cup', bestFor: ['baking in a pinch'], notes: 'Adds fat content. Works for baking but not drinking or cereal.' },
    ],
    tips: [
      'Use unsweetened plant milk for savory cooking',
      'Oat milk is the creamiest plant milk for coffee and sauces',
      'Full-fat coconut milk (canned) substitutes for cream, not milk',
      'Shake plant milk cartons before using — they can separate',
    ],
    relatedSlugs: ['buttermilk', 'heavy-cream', 'yogurt'],
  },
  {
    slug: 'buttermilk',
    ingredient: 'Buttermilk',
    category: 'dairy',
    description: 'Easy buttermilk substitutes you can make at home in minutes. Buttermilk adds tanginess and helps activate baking soda.',
    substitutes: [
      { name: 'Milk + vinegar', ratio: '1 cup milk + 1 tbsp white vinegar', bestFor: ['pancakes', 'biscuits', 'cakes', 'fried chicken'], notes: 'Stir and let sit 5-10 minutes until curdled. Most popular substitute.' },
      { name: 'Milk + lemon juice', ratio: '1 cup milk + 1 tbsp lemon juice', bestFor: ['pancakes', 'muffins', 'dressings'], notes: 'Same as vinegar method. Adds slight lemon flavor.' },
      { name: 'Plain yogurt + milk', ratio: '3/4 cup yogurt + 1/4 cup milk', bestFor: ['baking', 'marinades'], notes: 'Thin yogurt to buttermilk consistency. Good tang.' },
      { name: 'Sour cream + milk', ratio: '3/4 cup sour cream + 1/4 cup milk', bestFor: ['baking', 'dressings'], notes: 'Rich and tangy. Slightly thicker than real buttermilk.' },
      { name: 'Cream of tartar + milk', ratio: '1 cup milk + 1 3/4 tsp cream of tartar', bestFor: ['baking'], notes: 'Good acid substitute when you don\'t have vinegar or lemon.' },
    ],
    tips: [
      'The vinegar + milk method is the easiest and most reliable',
      'Any acidic liquid curdles milk into a buttermilk-like consistency',
      'Buttermilk reacts with baking soda for extra lift in baked goods',
      'Use whole milk for the richest substitute',
    ],
    relatedSlugs: ['milk', 'sour-cream', 'yogurt'],
  },
  {
    slug: 'sour-cream',
    ingredient: 'Sour Cream',
    category: 'dairy',
    description: 'Sour cream alternatives for baking, dips, and toppings.',
    substitutes: [
      { name: 'Plain Greek yogurt', ratio: '1:1', bestFor: ['baking', 'dips', 'toppings', 'dressings'], notes: 'Best all-around substitute. Slightly tangier and lower in fat.' },
      { name: 'Cottage cheese (blended)', ratio: '1:1 (blended smooth)', bestFor: ['dips', 'baking'], notes: 'Blend until smooth. Higher in protein. Add lemon juice for tang.' },
      { name: 'Crème fraîche', ratio: '1:1', bestFor: ['sauces', 'toppings', 'baking'], notes: 'Richer and less tangy than sour cream. Won\'t curdle when heated.' },
      { name: 'Cashew cream', ratio: '1:1', bestFor: ['vegan dips', 'sauces', 'toppings'], notes: 'Soak cashews 4 hours, blend with lemon juice. Dairy-free option.' },
    ],
    tips: [
      'Greek yogurt is the closest match for both taste and texture',
      'For baking, any creamy dairy substitute works at a 1:1 ratio',
      'Sour cream adds moisture and tenderness to baked goods',
      'For tacos and burritos, Greek yogurt is an excellent swap',
    ],
    relatedSlugs: ['yogurt', 'cream-cheese', 'heavy-cream'],
  },
  {
    slug: 'heavy-cream',
    ingredient: 'Heavy Cream',
    category: 'dairy',
    description: 'Substitutes for heavy cream in soups, sauces, and baking.',
    substitutes: [
      { name: 'Milk + butter', ratio: '3/4 cup milk + 1/4 cup melted butter', bestFor: ['sauces', 'soups', 'baking'], notes: 'Won\'t whip, but works for cooking. Closest fat content match.' },
      { name: 'Half-and-half', ratio: '1:1', bestFor: ['soups', 'sauces', 'coffee'], notes: 'Lower fat (10-18% vs 36%). Add a tbsp of butter for richness.' },
      { name: 'Coconut cream', ratio: '1:1', bestFor: ['curries', 'whipped cream', 'desserts'], notes: 'Refrigerate can overnight, scoop thick part. Whips well. Coconut flavor.' },
      { name: 'Evaporated milk', ratio: '1:1', bestFor: ['soups', 'sauces', 'baking'], notes: 'Slightly caramelized flavor. Lower in fat but similar consistency.' },
      { name: 'Cashew cream', ratio: '1:1', bestFor: ['soups', 'sauces', 'pasta'], notes: 'Blend soaked cashews with water. Neutral flavor, vegan option.' },
    ],
    tips: [
      'For whipping, only coconut cream works as a dairy-free option',
      'Milk + butter is the best substitute for cooking and baking',
      'Half-and-half works in most recipes but is thinner',
      'Heavy cream has about 36% fat — substitutes with less fat may thin sauces',
    ],
    relatedSlugs: ['milk', 'butter', 'sour-cream'],
  },
  {
    slug: 'yogurt',
    ingredient: 'Yogurt',
    category: 'dairy',
    description: 'Alternatives to yogurt for baking, marinades, and eating.',
    substitutes: [
      { name: 'Sour cream', ratio: '1:1', bestFor: ['baking', 'dips', 'toppings'], notes: 'Higher in fat, similar tanginess. Works in all baking recipes.' },
      { name: 'Buttermilk', ratio: '1 cup minus 2 tbsp per cup yogurt', bestFor: ['baking', 'marinades', 'dressings'], notes: 'Thinner consistency. Reduce other liquids slightly.' },
      { name: 'Cottage cheese (blended)', ratio: '1:1', bestFor: ['smoothies', 'baking'], notes: 'Blend until smooth. Higher protein, milder flavor.' },
      { name: 'Coconut yogurt', ratio: '1:1', bestFor: ['smoothies', 'baking', 'parfaits'], notes: 'Dairy-free option. Slight coconut flavor. Check sugar content.' },
      { name: 'Silken tofu (blended)', ratio: '1:1', bestFor: ['smoothies', 'baking'], notes: 'Neutral flavor, creamy texture. Add lemon juice for tang.' },
    ],
    tips: [
      'Sour cream is the easiest 1:1 swap for yogurt in baking',
      'Greek yogurt is thicker than regular — adjust if needed',
      'For marinades, any acidic dairy works to tenderize meat',
    ],
    relatedSlugs: ['sour-cream', 'buttermilk', 'milk'],
  },
  {
    slug: 'cream-cheese',
    ingredient: 'Cream Cheese',
    category: 'dairy',
    description: 'Substitutes for cream cheese in frostings, dips, cheesecakes, and spreads.',
    substitutes: [
      { name: 'Mascarpone', ratio: '1:1', bestFor: ['frostings', 'cheesecake', 'dips'], notes: 'Richer and creamier. Italian cream cheese essentially. Slightly sweeter.' },
      { name: 'Neufchâtel cheese', ratio: '1:1', bestFor: ['spreads', 'frostings', 'baking'], notes: 'Lower fat version of cream cheese. Sold in most grocery stores.' },
      { name: 'Ricotta (strained)', ratio: '1:1 (strained overnight)', bestFor: ['baking', 'pasta dishes'], notes: 'Strain through cheesecloth to thicken. Milder, slightly grainy.' },
      { name: 'Cottage cheese (blended)', ratio: '1:1 (blended smooth)', bestFor: ['dips', 'baking'], notes: 'Blend until very smooth. Lower fat, higher protein.' },
      { name: 'Cashew cream cheese', ratio: '1:1', bestFor: ['vegan cheesecakes', 'spreads'], notes: 'Soak cashews, blend with lemon juice and nutritional yeast.' },
    ],
    tips: [
      'Mascarpone is the closest match in texture and richness',
      'Neufchâtel is literally just lower-fat cream cheese',
      'For frostings, make sure substitutes are cold and thick',
      'Cream cheese should be at room temperature for smooth mixing',
    ],
    relatedSlugs: ['sour-cream', 'heavy-cream', 'butter'],
  },
  {
    slug: 'baking-powder',
    ingredient: 'Baking Powder',
    category: 'baking',
    description: 'How to substitute baking powder using baking soda and acid. Baking powder is baking soda + acid + starch.',
    substitutes: [
      { name: 'Baking soda + cream of tartar', ratio: '1/4 tsp baking soda + 1/2 tsp cream of tartar per 1 tsp baking powder', bestFor: ['all baking'], notes: 'The classic homemade baking powder. Mix fresh each time.' },
      { name: 'Baking soda + lemon juice', ratio: '1/4 tsp baking soda + 1/2 tsp lemon juice per 1 tsp baking powder', bestFor: ['cakes', 'muffins'], notes: 'May add slight lemon flavor. Acts quickly — bake immediately.' },
      { name: 'Baking soda + vinegar', ratio: '1/4 tsp baking soda + 1/2 tsp vinegar per 1 tsp baking powder', bestFor: ['quick breads', 'cakes'], notes: 'Vinegar flavor bakes off. Mix into batter and bake right away.' },
      { name: 'Self-rising flour', ratio: 'Replace all-purpose flour with self-rising flour', bestFor: ['biscuits', 'pancakes', 'cakes'], notes: 'Already contains baking powder and salt. Omit both from recipe.' },
    ],
    tips: [
      'Baking powder = baking soda + acid. You need both components.',
      'Test if your baking powder is still active: add to hot water — it should bubble vigorously',
      'Baking powder expires! Replace every 6-12 months',
      'Double-acting baking powder reacts twice: when wet and when heated',
    ],
    relatedSlugs: ['baking-soda', 'flour-self-rising', 'yeast'],
  },
  {
    slug: 'baking-soda',
    ingredient: 'Baking Soda',
    category: 'baking',
    description: 'Baking soda substitutes for when you run out. Baking soda needs an acid to activate.',
    substitutes: [
      { name: 'Baking powder', ratio: '3 tsp baking powder per 1 tsp baking soda', bestFor: ['most baking recipes'], notes: 'Use 3x the amount. May slightly alter texture (less spread in cookies).' },
      { name: 'Potassium bicarbonate', ratio: '1:1', bestFor: ['low-sodium baking'], notes: 'Sodium-free alternative. Same leavening power.' },
      { name: 'Self-rising flour', ratio: 'Replace flour and omit baking soda + salt', bestFor: ['biscuits', 'quick breads'], notes: 'Contains baking powder, not soda. Results may differ slightly.' },
    ],
    tips: [
      'Baking soda is 3-4x stronger than baking powder',
      'Baking soda needs acid (buttermilk, yogurt, vinegar, lemon) to work',
      'Too much baking soda gives a soapy, metallic taste',
      'Test freshness: add vinegar to baking soda — should fizz immediately',
    ],
    relatedSlugs: ['baking-powder', 'flour-self-rising'],
  },
  {
    slug: 'yeast',
    ingredient: 'Yeast',
    category: 'baking',
    description: 'Yeast alternatives for bread baking when you don\'t have yeast available.',
    substitutes: [
      { name: 'Baking powder', ratio: '1 tsp baking powder per 1 tsp yeast', bestFor: ['quick breads', 'pizza dough', 'flatbreads'], notes: 'No rising time needed. Won\'t give the same yeasty flavor or chewy texture.' },
      { name: 'Baking soda + acid', ratio: '1/2 tsp baking soda + 1/2 tsp lemon juice per 1 tsp yeast', bestFor: ['quick breads', 'flatbreads'], notes: 'Act quickly — mix and bake immediately.' },
      { name: 'Sourdough starter', ratio: '1 cup starter replaces 1 packet yeast (reduce flour by 1/2 cup and water by 1/4 cup)', bestFor: ['bread', 'pizza', 'pancakes'], notes: 'Requires an active starter. Adds tangy flavor. Longer rise time.' },
    ],
    tips: [
      'No substitute truly replicates yeast bread texture',
      'Baking powder substitutes make quick bread-style results',
      'Active dry yeast and instant yeast are interchangeable (1:1)',
      'Test if yeast is alive: dissolve in warm water with sugar — should foam in 10 minutes',
      'Store yeast in the freezer for longest shelf life',
    ],
    relatedSlugs: ['baking-powder', 'baking-soda', 'flour-bread'],
  },
  {
    slug: 'flour-all-purpose',
    ingredient: 'All-Purpose Flour',
    category: 'baking',
    description: 'Alternatives to all-purpose flour for different dietary needs or when you\'ve run out.',
    substitutes: [
      { name: 'Whole wheat flour', ratio: '3/4 cup per 1 cup AP flour', bestFor: ['bread', 'muffins', 'pancakes'], notes: 'Denser, nuttier. Use less. Add extra liquid. Can mix 50/50 with AP.' },
      { name: 'Cake flour', ratio: '1 cup + 2 tbsp per 1 cup AP flour', bestFor: ['cakes', 'cupcakes'], notes: 'Lower protein = more tender. Use slightly more.' },
      { name: 'Bread flour', ratio: '1:1', bestFor: ['bread', 'pizza dough'], notes: 'Higher protein = more gluten = chewier. Works fine as 1:1 swap.' },
      { name: 'Almond flour', ratio: '1:1 but add extra binding', bestFor: ['cookies', 'cakes', 'muffins'], notes: 'Gluten-free. Very different texture. Add egg or xanthan gum for binding.' },
      { name: 'Oat flour', ratio: '1:1', bestFor: ['pancakes', 'muffins', 'cookies'], notes: 'Blend oats in a food processor. Gluten-free if using GF oats.' },
    ],
    tips: [
      'All-purpose flour has medium protein content (10-12%)',
      'For a cake flour substitute: 1 cup AP minus 2 tbsp + 2 tbsp cornstarch',
      'Gluten-free flours often need xanthan gum for structure',
      'Measure flour by spooning into cup and leveling — don\'t scoop',
    ],
    relatedSlugs: ['flour-self-rising', 'flour-cake', 'flour-bread', 'cornstarch'],
  },
  {
    slug: 'flour-self-rising',
    ingredient: 'Self-Rising Flour',
    category: 'baking',
    description: 'How to make self-rising flour at home with all-purpose flour, baking powder, and salt.',
    substitutes: [
      { name: 'AP flour + baking powder + salt', ratio: '1 cup AP flour + 1.5 tsp baking powder + 1/4 tsp salt per cup', bestFor: ['biscuits', 'pancakes', 'quick breads'], notes: 'The exact homemade equivalent. Whisk together before using.' },
    ],
    tips: [
      'Self-rising flour = all-purpose flour + baking powder + salt',
      'When using self-rising flour, omit baking powder and salt from the recipe',
      'Self-rising flour uses a lower protein AP flour (soft wheat)',
      'Don\'t use self-rising flour for yeast breads — the leavening agents conflict',
    ],
    relatedSlugs: ['flour-all-purpose', 'baking-powder'],
  },
  {
    slug: 'flour-cake',
    ingredient: 'Cake Flour',
    category: 'baking',
    description: 'Make cake flour at home for lighter, more tender cakes and pastries.',
    substitutes: [
      { name: 'AP flour + cornstarch', ratio: '1 cup minus 2 tbsp AP flour + 2 tbsp cornstarch', bestFor: ['cakes', 'cupcakes', 'pastry'], notes: 'Sift together twice. Reduces protein content to mimic cake flour.' },
    ],
    tips: [
      'Cake flour has lower protein (7-9%) than AP flour (10-12%)',
      'Lower protein = less gluten = more tender crumb',
      'The cornstarch method is extremely reliable',
      'Sift the mixture to ensure even distribution',
    ],
    relatedSlugs: ['flour-all-purpose', 'cornstarch'],
  },
  {
    slug: 'flour-bread',
    ingredient: 'Bread Flour',
    category: 'baking',
    description: 'What to use when you don\'t have bread flour for yeast breads and pizza dough.',
    substitutes: [
      { name: 'All-purpose flour', ratio: '1:1', bestFor: ['bread', 'pizza dough', 'bagels'], notes: 'Works fine. Bread will be slightly less chewy. Add 1 tsp vital wheat gluten per cup for closer match.' },
      { name: 'AP flour + vital wheat gluten', ratio: '1 cup AP flour + 1 tsp vital wheat gluten', bestFor: ['artisan bread', 'bagels', 'pizza'], notes: 'Adds the extra protein that bread flour provides.' },
    ],
    tips: [
      'Bread flour has higher protein (12-14%) for more gluten development',
      'All-purpose flour works for most bread recipes with slightly softer results',
      'Vital wheat gluten is available in most grocery store baking aisles',
      'Kneading time may need to increase slightly with AP flour',
    ],
    relatedSlugs: ['flour-all-purpose', 'yeast'],
  },
  {
    slug: 'cornstarch',
    ingredient: 'Cornstarch',
    category: 'baking',
    description: 'Thickening agent alternatives to cornstarch for sauces, gravies, and pies.',
    substitutes: [
      { name: 'All-purpose flour', ratio: '2 tbsp flour per 1 tbsp cornstarch', bestFor: ['gravies', 'sauces', 'soups'], notes: 'Use twice as much. Makes sauces slightly opaque instead of clear.' },
      { name: 'Arrowroot powder', ratio: '1:1', bestFor: ['sauces', 'fruit fillings', 'glazes'], notes: 'Clear finish like cornstarch. Don\'t cook too long or it thins out.' },
      { name: 'Tapioca starch', ratio: '2 tbsp per 1 tbsp cornstarch', bestFor: ['pie fillings', 'puddings'], notes: 'Good for fruit pies. Makes slightly chewy/gummy texture.' },
      { name: 'Potato starch', ratio: '1:1', bestFor: ['soups', 'gravies'], notes: 'Add at the end of cooking. Breaks down with prolonged heat.' },
    ],
    tips: [
      'Always make a slurry (mix with cold water) before adding to hot liquids',
      'Cornstarch thickens at a lower temperature than flour',
      'Cornstarch makes clear, glossy sauces; flour makes opaque sauces',
      'Don\'t boil cornstarch-thickened sauces for too long or they\'ll thin',
    ],
    relatedSlugs: ['flour-all-purpose', 'flour-cake'],
  },
  {
    slug: 'breadcrumbs',
    ingredient: 'Breadcrumbs',
    category: 'baking',
    description: 'Breadcrumb alternatives for coating, binding, and topping recipes.',
    substitutes: [
      { name: 'Crushed crackers', ratio: '1:1', bestFor: ['coating', 'casserole toppings'], notes: 'Saltines, Ritz, or any cracker. Saltier than breadcrumbs.' },
      { name: 'Crushed cornflakes', ratio: '1:1', bestFor: ['coating for frying', 'casseroles'], notes: 'Extra crispy coating. Crush in a bag with a rolling pin.' },
      { name: 'Panko', ratio: '1:1', bestFor: ['frying', 'baking', 'au gratin'], notes: 'Japanese breadcrumbs — larger, crispier, lighter than regular.' },
      { name: 'Rolled oats', ratio: '1:1', bestFor: ['meatloaf', 'meatballs', 'coatings'], notes: 'Pulse briefly in food processor for finer texture. Adds fiber.' },
      { name: 'Crushed nuts', ratio: '1:1', bestFor: ['coating', 'toppings'], notes: 'Almonds, pecans, or walnuts. Adds flavor and protein. Gluten-free.' },
    ],
    tips: [
      'Make your own breadcrumbs from stale bread in a food processor',
      'Toast breadcrumb substitutes in butter for better flavor on casseroles',
      'For gluten-free: use crushed rice cereal, nuts, or GF crackers',
    ],
    relatedSlugs: ['flour-all-purpose', 'eggs'],
  },
  {
    slug: 'vanilla-extract',
    ingredient: 'Vanilla Extract',
    category: 'baking',
    description: 'Vanilla extract alternatives for baking when you\'re out or want a different flavor.',
    substitutes: [
      { name: 'Vanilla bean paste', ratio: '1:1', bestFor: ['custards', 'ice cream', 'cakes'], notes: 'Thicker, with visible vanilla bean specks. Richer flavor.' },
      { name: 'Vanilla bean', ratio: 'Seeds from 1/2 bean per 1 tsp extract', bestFor: ['custards', 'crème brûlée', 'ice cream'], notes: 'Split and scrape seeds. Expensive but most authentic flavor.' },
      { name: 'Maple syrup', ratio: '1:1', bestFor: ['cookies', 'pancakes', 'oatmeal'], notes: 'Different flavor but adds warmth and sweetness. Use pure maple syrup.' },
      { name: 'Almond extract', ratio: '1/2 tsp per 1 tsp vanilla', bestFor: ['cookies', 'cakes', 'frostings'], notes: 'Very potent — use half the amount. Adds cherry-almond flavor.' },
      { name: 'Skip it', ratio: 'Omit entirely', bestFor: ['recipes calling for 1 tsp or less'], notes: 'Vanilla is often optional in small amounts. The recipe will still work.' },
    ],
    tips: [
      'Imitation vanilla (vanillin) works fine in baked goods where it\'s cooked',
      'Real vanilla extract is best for no-bake recipes where flavor shines',
      'Store vanilla extract in a cool, dark place — it lasts indefinitely',
      'You can make your own extract: split vanilla beans in vodka for 8 weeks',
    ],
    relatedSlugs: ['sugar-white', 'eggs', 'butter'],
  },
  {
    slug: 'sugar-white',
    ingredient: 'White Sugar (Granulated)',
    category: 'sweeteners',
    description: 'Alternatives to white granulated sugar for baking and cooking.',
    substitutes: [
      { name: 'Brown sugar', ratio: '1:1 (packed)', bestFor: ['cookies', 'cakes', 'sauces'], notes: 'Adds moisture and molasses flavor. Makes chewier cookies.' },
      { name: 'Honey', ratio: '3/4 cup per 1 cup sugar, reduce liquid by 2 tbsp', bestFor: ['quick breads', 'muffins', 'dressings'], notes: 'Sweeter than sugar. Lower oven temp by 25°F. Adds moisture.' },
      { name: 'Maple syrup', ratio: '3/4 cup per 1 cup sugar, reduce liquid by 3 tbsp', bestFor: ['pancakes', 'baking', 'glazes'], notes: 'Adds maple flavor. Use pure, not pancake syrup.' },
      { name: 'Coconut sugar', ratio: '1:1', bestFor: ['cookies', 'coffee', 'sauces'], notes: 'Lower glycemic index. Brown color and mild caramel flavor.' },
    ],
    tips: [
      'When substituting liquid sweeteners, reduce other liquids in the recipe',
      'White sugar provides structure in baking — substitutes change texture',
      'For creaming butter and sugar, only dry sugars work properly',
      'Coconut sugar is the closest dry substitute behavior-wise',
    ],
    relatedSlugs: ['sugar-brown', 'honey', 'maple-syrup', 'powdered-sugar'],
  },
  {
    slug: 'sugar-brown',
    ingredient: 'Brown Sugar',
    category: 'sweeteners',
    description: 'How to make brown sugar at home and alternatives for baking.',
    substitutes: [
      { name: 'White sugar + molasses', ratio: '1 cup white sugar + 1 tbsp molasses (light) or 2 tbsp (dark)', bestFor: ['any recipe calling for brown sugar'], notes: 'The exact homemade equivalent. Mix thoroughly.' },
      { name: 'White sugar', ratio: '1:1', bestFor: ['recipes where color/flavor don\'t matter'], notes: 'Loses molasses flavor and moisture. Cookies will be crispier, not chewy.' },
      { name: 'Coconut sugar', ratio: '1:1', bestFor: ['cookies', 'sauces', 'marinades'], notes: 'Similar caramel flavor and brown color. Slightly drier.' },
      { name: 'Maple syrup', ratio: '3/4 cup per 1 cup, reduce liquid by 3 tbsp', bestFor: ['sauces', 'marinades', 'baking'], notes: 'Different flavor profile but adds similar depth and moisture.' },
    ],
    tips: [
      'Brown sugar is simply white sugar + molasses',
      'Light brown sugar: 1 tbsp molasses per cup. Dark: 2 tbsp per cup.',
      'Pack brown sugar firmly when measuring in cups',
      'Store brown sugar in an airtight container to prevent hardening',
      'Soften hard brown sugar: microwave with a damp paper towel for 20 seconds',
    ],
    relatedSlugs: ['sugar-white', 'honey', 'maple-syrup'],
  },
  {
    slug: 'powdered-sugar',
    ingredient: 'Powdered Sugar',
    category: 'sweeteners',
    description: 'Make powdered sugar (confectioners\' sugar) at home with granulated sugar and cornstarch.',
    substitutes: [
      { name: 'Blended granulated sugar', ratio: 'Blend 1 cup sugar + 1 tbsp cornstarch in blender', bestFor: ['frostings', 'glazes', 'dusting'], notes: 'Blend on high for 30-60 seconds until powdery. Exact homemade equivalent.' },
    ],
    tips: [
      'A high-speed blender works better than a food processor',
      'Homemade powdered sugar may be slightly coarser than store-bought',
      'The cornstarch prevents clumping (commercial versions include it too)',
      'Sift before using for the smoothest frostings',
    ],
    relatedSlugs: ['sugar-white', 'cornstarch'],
  },
  {
    slug: 'honey',
    ingredient: 'Honey',
    category: 'sweeteners',
    description: 'Honey substitutes for baking, cooking, and drizzling.',
    substitutes: [
      { name: 'Maple syrup', ratio: '1:1', bestFor: ['drizzling', 'baking', 'dressings'], notes: 'Closest flavor match for drizzling. Slightly thinner than honey.' },
      { name: 'Agave nectar', ratio: '1:1', bestFor: ['drinks', 'dressings', 'baking'], notes: 'Milder flavor, slightly thinner. Dissolves easily in cold drinks.' },
      { name: 'Corn syrup', ratio: '1:1', bestFor: ['baking', 'candy making'], notes: 'Less sweet than honey. Good for texture in pecan pie and candy.' },
      { name: 'Molasses', ratio: '1:1', bestFor: ['baking', 'BBQ sauce', 'marinades'], notes: 'Much stronger flavor. Use light molasses for milder taste.' },
      { name: 'Sugar + water', ratio: '1.25 cups sugar + 1/4 cup water per 1 cup honey', bestFor: ['baking'], notes: 'Dissolve sugar in warm water. Lacks honey flavor but works structurally.' },
    ],
    tips: [
      'Honey is about 25% sweeter than sugar by weight',
      'Coat measuring cups with oil before measuring honey — it slides right out',
      'Never give honey to infants under 1 year old',
      'Crystallized honey is fine — warm gently to re-liquefy',
    ],
    relatedSlugs: ['maple-syrup', 'sugar-white', 'sugar-brown'],
  },
  {
    slug: 'maple-syrup',
    ingredient: 'Maple Syrup',
    category: 'sweeteners',
    description: 'Maple syrup substitutes for baking, pancakes, and cooking.',
    substitutes: [
      { name: 'Honey', ratio: '1:1', bestFor: ['pancakes', 'baking', 'marinades'], notes: 'Thicker and sweeter. Different flavor but similar sweetness level.' },
      { name: 'Brown sugar syrup', ratio: '1/2 cup brown sugar + 1/4 cup water, heated', bestFor: ['pancakes', 'oatmeal'], notes: 'Quick homemade syrup. Dissolve sugar in simmering water.' },
      { name: 'Agave nectar', ratio: '1:1', bestFor: ['drizzling', 'drinks', 'baking'], notes: 'Milder, less complex flavor. Good vegan option.' },
      { name: 'Molasses + corn syrup', ratio: '1/2 cup each per 1 cup maple syrup', bestFor: ['baking', 'glazes'], notes: 'Mimics the deep sweetness. Use light molasses.' },
    ],
    tips: [
      'Use pure maple syrup, not "pancake syrup" (which is mostly corn syrup)',
      'Grade A dark/robust has the most maple flavor for baking',
      'Store opened maple syrup in the refrigerator',
      'Maple syrup can mold — discard if you see any',
    ],
    relatedSlugs: ['honey', 'sugar-brown', 'sugar-white'],
  },
  {
    slug: 'tomato-paste',
    ingredient: 'Tomato Paste',
    category: 'pantry',
    description: 'What to use when you don\'t have tomato paste. Tomato paste is concentrated tomato flavor.',
    substitutes: [
      { name: 'Tomato sauce (reduced)', ratio: '3 tbsp tomato sauce per 1 tbsp paste (cook down)', bestFor: ['sauces', 'soups', 'stews'], notes: 'Simmer sauce to reduce by half for thicker consistency.' },
      { name: 'Canned tomatoes (blended and reduced)', ratio: 'Blend and cook down 1/4 cup per 1 tbsp paste', bestFor: ['soups', 'stews'], notes: 'Blend smooth, then simmer to concentrate. Closest to homemade.' },
      { name: 'Ketchup', ratio: '1 tbsp per 1 tbsp paste', bestFor: ['quick sauces', 'meatloaf'], notes: 'Has added sugar and vinegar. Works in a pinch but changes flavor.' },
      { name: 'Sun-dried tomatoes (blended)', ratio: 'Blend 1.5 tbsp into paste per 1 tbsp', bestFor: ['pasta sauces', 'dips'], notes: 'Soak in hot water first, then blend. Concentrated tomato flavor.' },
    ],
    tips: [
      'Tomato paste is just tomatoes cooked down to a thick concentrate',
      'Freeze leftover paste in 1 tbsp portions in an ice cube tray',
      'Toast tomato paste in oil for 1-2 minutes to deepen flavor',
      'Tube tomato paste is easier to use than cans for small amounts',
    ],
    relatedSlugs: ['tomato-sauce', 'broth'],
  },
  {
    slug: 'tomato-sauce',
    ingredient: 'Tomato Sauce',
    category: 'pantry',
    description: 'Tomato sauce alternatives for pasta, pizza, and cooking.',
    substitutes: [
      { name: 'Tomato paste + water', ratio: '1/4 cup paste + 3/4 cup water per 1 cup sauce', bestFor: ['pasta', 'pizza', 'casseroles'], notes: 'Mix and season to taste. Add Italian herbs.' },
      { name: 'Canned crushed tomatoes', ratio: '1:1 (blend if smoother needed)', bestFor: ['pasta', 'soups', 'stews'], notes: 'Chunkier texture. Blend for smooth sauce. May need to simmer down.' },
      { name: 'Canned diced tomatoes (blended)', ratio: '1:1', bestFor: ['sauces', 'soups'], notes: 'Blend to desired smoothness. Drain some liquid if needed.' },
      { name: 'Fresh tomatoes', ratio: '2 lbs fresh per 1 cup sauce', bestFor: ['fresh pasta sauce'], notes: 'Blanch, peel, seed, and cook down. Best in summer with ripe tomatoes.' },
    ],
    tips: [
      'Tomato sauce is just seasoned, smooth, cooked tomatoes',
      'Tomato paste + water is the quickest substitute',
      'Add a pinch of sugar to cut acidity in tomato-based sauces',
      'Simmer any tomato substitute for 15-20 minutes to develop flavor',
    ],
    relatedSlugs: ['tomato-paste', 'broth'],
  },
  {
    slug: 'broth',
    ingredient: 'Broth / Stock',
    category: 'pantry',
    description: 'Chicken broth, beef broth, and vegetable broth substitutes for soups, sauces, and cooking.',
    substitutes: [
      { name: 'Bouillon cube + water', ratio: '1 cube per 1 cup water', bestFor: ['soups', 'rice', 'sauces'], notes: 'Saltier than broth. Start with less and adjust. Available in chicken, beef, veggie.' },
      { name: 'Better Than Bouillon paste', ratio: '1 tsp per 1 cup water', bestFor: ['all cooking'], notes: 'Concentrated paste. Excellent flavor. Keeps in fridge for months.' },
      { name: 'Water + soy sauce', ratio: '1 cup water + 1 tbsp soy sauce', bestFor: ['stir-fries', 'rice', 'quick soups'], notes: 'Adds umami and color. Lower sodium soy sauce recommended.' },
      { name: 'Water + butter', ratio: '1 cup water + 1 tbsp butter', bestFor: ['rice', 'simple sauces'], notes: 'Adds richness. Won\'t have the same depth of flavor as broth.' },
      { name: 'Wine or beer', ratio: 'Replace up to half the broth', bestFor: ['stews', 'braises', 'deglazing'], notes: 'Adds flavor complexity. Alcohol cooks off. Use the rest as water.' },
    ],
    tips: [
      'Bouillon cubes are the most convenient shelf-stable substitute',
      'Save veggie scraps in a freezer bag to make homemade stock',
      'Mushroom broth adds great umami for vegetarian recipes',
      'Low-sodium broth lets you control salt levels better',
    ],
    relatedSlugs: ['wine-cooking', 'tomato-sauce'],
  },
  {
    slug: 'wine-cooking',
    ingredient: 'Cooking Wine',
    category: 'pantry',
    description: 'Non-alcoholic substitutes for wine in cooking. Wine adds acid, sweetness, and depth.',
    substitutes: [
      { name: 'Broth + vinegar', ratio: '1 cup broth + 1 tbsp vinegar per cup wine', bestFor: ['deglazing', 'sauces', 'stews'], notes: 'Use chicken broth for white wine, beef broth for red. Closest substitute.' },
      { name: 'Grape juice + vinegar', ratio: '3/4 cup juice + 1 tbsp vinegar per cup', bestFor: ['sauces', 'marinades'], notes: 'White grape juice for white wine, red for red wine. Adds sweetness.' },
      { name: 'Apple cider vinegar + broth', ratio: '1 tbsp ACV + rest as broth per cup', bestFor: ['pork dishes', 'chicken dishes'], notes: 'Good acid substitute. Apple flavor works well with pork.' },
      { name: 'Lemon juice + broth', ratio: '1 tbsp lemon juice + rest as broth per cup', bestFor: ['seafood', 'chicken', 'cream sauces'], notes: 'Good for white wine substitution. Adds brightness.' },
    ],
    tips: [
      'Wine in cooking adds acid, not just alcohol — you need that acid component',
      'Never use "cooking wine" from the grocery store — it\'s full of salt and preservatives',
      'If you wouldn\'t drink it, don\'t cook with it',
      'Most alcohol cooks off when simmered for 15+ minutes',
    ],
    relatedSlugs: ['broth', 'tomato-sauce'],
  },
  {
    slug: 'garlic',
    ingredient: 'Garlic',
    category: 'pantry',
    description: 'Garlic substitutes and equivalents for fresh, minced, and powdered garlic.',
    substitutes: [
      { name: 'Garlic powder', ratio: '1/8 tsp per clove', bestFor: ['dry rubs', 'seasoning blends', 'dressings'], notes: 'Concentrated flavor. No texture. Add early in cooking.' },
      { name: 'Garlic salt', ratio: '1/2 tsp per clove (reduce other salt)', bestFor: ['seasoning meat', 'popcorn'], notes: 'Contains salt — reduce other salt in the recipe.' },
      { name: 'Jarred minced garlic', ratio: '1/2 tsp per clove', bestFor: ['sautéing', 'sauces', 'marinades'], notes: 'Convenient but milder than fresh. Keeps for months in fridge.' },
      { name: 'Shallots', ratio: '1 small shallot per 2 cloves', bestFor: ['sauces', 'dressings', 'sautéing'], notes: 'Milder, sweeter. Good in refined dishes where garlic might be too strong.' },
    ],
    tips: [
      'Fresh garlic has the strongest, most complex flavor',
      'Pre-minced garlic is convenient but less potent than fresh',
      'Garlic burns quickly — add it after onions, not before',
      'Roasted garlic is mild and sweet — great for spreads and mashed potatoes',
    ],
    relatedSlugs: ['onion', 'broth'],
  },
  {
    slug: 'onion',
    ingredient: 'Onion',
    category: 'pantry',
    description: 'Onion substitutes for when you\'re out of fresh onions or need a different form.',
    substitutes: [
      { name: 'Onion powder', ratio: '1 tsp per small onion', bestFor: ['dry rubs', 'soups', 'sauces'], notes: 'No texture but good flavor. Add early in cooking.' },
      { name: 'Dried minced onion', ratio: '1 tbsp per small onion', bestFor: ['soups', 'casseroles', 'meatloaf'], notes: 'Rehydrates during cooking. Convenient shelf-stable option.' },
      { name: 'Shallots', ratio: '3 shallots per 1 medium onion', bestFor: ['sauces', 'vinaigrettes', 'sautéing'], notes: 'Milder and sweeter than yellow onions. More refined flavor.' },
      { name: 'Leeks (white part)', ratio: '1 large leek per 1 medium onion', bestFor: ['soups', 'quiche', 'sautéing'], notes: 'Milder, slightly sweet. Clean thoroughly — dirt hides in layers.' },
      { name: 'Celery', ratio: '2 stalks per 1 onion', bestFor: ['soups', 'stews', 'stuffing'], notes: 'Different flavor but adds aromatic base. Part of mirepoix.' },
    ],
    tips: [
      'Yellow onions are the most versatile for cooking',
      'Red onions are best raw in salads and sandwiches',
      'Sweet onions (Vidalia) are great for caramelizing',
      'To reduce tears: chill onions before cutting, use a sharp knife',
    ],
    relatedSlugs: ['garlic', 'broth'],
  },
];

export function getSubstitutionBySlug(slug: string): Substitution | undefined {
  return substitutions.find((s) => s.slug === slug);
}

export function getAllSubstitutionSlugs(): string[] {
  return substitutions.map((s) => s.slug);
}

export function getSubstitutionsByCategory(category: Substitution['category']): Substitution[] {
  return substitutions.filter((s) => s.category === category);
}
