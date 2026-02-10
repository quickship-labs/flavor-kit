export interface MeasurementItem {
  label: string;
  value: string;
  notes?: string;
}

export interface MeasurementChart {
  slug: string;
  title: string;
  description: string;
  items: MeasurementItem[];
  tips: string[];
  relatedSlugs: string[];
}

export const measurementCharts: MeasurementChart[] = [
  {
    slug: 'equivalents',
    title: 'Kitchen Measurement Equivalents',
    description: 'Essential kitchen measurement equivalents chart. Cups, tablespoons, teaspoons, fluid ounces, and more.',
    items: [
      { label: '1 tablespoon', value: '3 teaspoons' },
      { label: '1/8 cup', value: '2 tablespoons' },
      { label: '1/4 cup', value: '4 tablespoons' },
      { label: '1/3 cup', value: '5 tablespoons + 1 teaspoon' },
      { label: '1/2 cup', value: '8 tablespoons' },
      { label: '2/3 cup', value: '10 tablespoons + 2 teaspoons' },
      { label: '3/4 cup', value: '12 tablespoons' },
      { label: '1 cup', value: '16 tablespoons = 8 fluid ounces' },
      { label: '1 pint', value: '2 cups = 16 fluid ounces' },
      { label: '1 quart', value: '4 cups = 2 pints = 32 fluid ounces' },
      { label: '1 gallon', value: '4 quarts = 8 pints = 16 cups' },
      { label: '1 pound', value: '16 ounces' },
      { label: '1 stick butter', value: '1/2 cup = 8 tablespoons = 4 ounces' },
    ],
    tips: [
      'Print this chart and keep it in your kitchen for quick reference',
      'Use liquid measuring cups for liquids and dry measuring cups for dry ingredients',
      'Level off dry ingredients with a straight edge for accuracy',
    ],
    relatedSlugs: ['abbreviations', 'produce-yields'],
  },
  {
    slug: 'abbreviations',
    title: 'Cooking Abbreviations Guide',
    description: 'Common cooking abbreviations and their meanings. What does tsp, tbsp, oz, and other recipe abbreviations mean?',
    items: [
      { label: 'tsp or t', value: 'teaspoon' },
      { label: 'tbsp or T', value: 'tablespoon' },
      { label: 'c', value: 'cup' },
      { label: 'fl oz', value: 'fluid ounce' },
      { label: 'oz', value: 'ounce (weight)' },
      { label: 'lb', value: 'pound' },
      { label: 'pt', value: 'pint' },
      { label: 'qt', value: 'quart' },
      { label: 'gal', value: 'gallon' },
      { label: 'mL', value: 'milliliter' },
      { label: 'L', value: 'liter' },
      { label: 'g', value: 'gram' },
      { label: 'kg', value: 'kilogram' },
      { label: 'pkg', value: 'package' },
      { label: 'env', value: 'envelope' },
      { label: 'sm', value: 'small' },
      { label: 'med', value: 'medium' },
      { label: 'lg', value: 'large' },
      { label: 'doz', value: 'dozen' },
      { label: 'approx', value: 'approximately' },
    ],
    tips: [
      'Capital T means tablespoon, lowercase t means teaspoon',
      'oz can mean weight ounces or fluid ounces — context matters',
      'Older recipes may use different abbreviations — when in doubt, look it up',
    ],
    relatedSlugs: ['equivalents', 'produce-yields'],
  },
  {
    slug: 'produce-yields',
    title: 'Produce Yields Chart',
    description: 'How much chopped, sliced, or juiced produce you get from whole fruits and vegetables.',
    items: [
      { label: '1 medium onion', value: '1 cup chopped' },
      { label: '1 large onion', value: '1.5 cups chopped' },
      { label: '1 medium bell pepper', value: '1 cup chopped' },
      { label: '1 stalk celery', value: '1/2 cup chopped' },
      { label: '1 medium carrot', value: '1/2 cup chopped or grated' },
      { label: '1 clove garlic', value: '1 teaspoon minced' },
      { label: '1 head garlic', value: '10-12 cloves' },
      { label: '1 medium tomato', value: '3/4 cup chopped' },
      { label: '1 medium potato', value: '1 cup cubed' },
      { label: '1 medium lemon', value: '3 tbsp juice + 1 tbsp zest' },
      { label: '1 medium lime', value: '2 tbsp juice + 1 tsp zest' },
      { label: '1 medium orange', value: '1/3 cup juice + 2 tbsp zest' },
      { label: '1 medium apple', value: '1 cup chopped' },
      { label: '1 medium banana', value: '1/3 cup mashed' },
      { label: '1 medium avocado', value: '1 cup sliced or 2/3 cup mashed' },
      { label: '1 lb fresh mushrooms', value: '5 cups sliced or 6 cups chopped' },
      { label: '1 bunch green onions', value: '1 cup sliced (6-8 onions)' },
      { label: '1 bunch fresh herbs', value: '1/2 cup packed leaves (approx.)' },
    ],
    tips: [
      'Yields vary based on size — these are averages',
      'Chop size affects yield: fine chop packs more densely than rough chop',
      'Prepped produce loses volume when cooked (especially leafy greens)',
    ],
    relatedSlugs: ['equivalents', 'pasta-portions'],
  },
  {
    slug: 'can-sizes',
    title: 'Standard Can Sizes Guide',
    description: 'Common can sizes for canned goods with cup and ounce equivalents.',
    items: [
      { label: '4 oz can', value: '1/2 cup', notes: 'Tomato paste, mushrooms, chiles' },
      { label: '6 oz can', value: '3/4 cup', notes: 'Tomato paste, tuna' },
      { label: '8 oz can', value: '1 cup', notes: 'Tomato sauce, fruit' },
      { label: '10.75 oz can', value: '1 1/4 cups', notes: 'Condensed soup' },
      { label: '12 oz can', value: '1 1/2 cups', notes: 'Evaporated milk, soda' },
      { label: '14 oz can', value: '1 2/3 cups', notes: 'Coconut milk, sweetened condensed milk' },
      { label: '14.5 oz can', value: '1 3/4 cups', notes: 'Diced tomatoes, broth' },
      { label: '15 oz can', value: '1 3/4 cups', notes: 'Beans, pumpkin, corn' },
      { label: '15.25 oz can', value: '1 3/4 cups', notes: 'Fruit, vegetables' },
      { label: '28 oz can', value: '3 1/2 cups', notes: 'Crushed/whole tomatoes' },
      { label: '29 oz can', value: '3 1/2 cups', notes: 'Pumpkin puree, fruit' },
      { label: '46 oz can', value: '5 3/4 cups', notes: 'Tomato juice, V8' },
      { label: '#10 can', value: '12-13 cups', notes: 'Food service/bulk (6 lbs 9 oz)' },
    ],
    tips: [
      '15 oz cans of beans are the most common in recipes',
      'Two 14.5 oz cans of tomatoes roughly equal one 28 oz can',
      'Drain and rinse canned beans to reduce sodium by about 40%',
      'Undrained tomatoes include liquid that counts as part of the recipe',
    ],
    relatedSlugs: ['equivalents', 'produce-yields'],
  },
  {
    slug: 'baking-pan-volumes',
    title: 'Baking Pan Volumes & Equivalents',
    description: 'Baking pan sizes, volumes, and equivalent pan substitutions for adjusting recipes.',
    items: [
      { label: '8" round (2" deep)', value: '6 cups', notes: 'Standard layer cake' },
      { label: '9" round (2" deep)', value: '8 cups', notes: 'Standard layer cake' },
      { label: '10" round (2" deep)', value: '10.5 cups', notes: 'Large layer cake' },
      { label: '8" x 8" square', value: '8 cups', notes: '= one 9" round' },
      { label: '9" x 9" square', value: '10 cups', notes: 'Brownies, bar cookies' },
      { label: '9" x 13" rectangle', value: '14 cups', notes: 'Casseroles, sheet cakes' },
      { label: '9" x 5" loaf', value: '8 cups', notes: 'Banana bread, pound cake' },
      { label: '8.5" x 4.5" loaf', value: '6 cups', notes: 'Smaller loaf pan' },
      { label: '9" pie plate', value: '4 cups', notes: 'Standard pie' },
      { label: '10" pie plate (deep)', value: '6 cups', notes: 'Deep dish pie' },
      { label: '9" springform', value: '10 cups', notes: 'Cheesecake' },
      { label: '10" Bundt pan', value: '12 cups', notes: 'Bundt cakes' },
      { label: '12-cup muffin tin', value: '12 x 1/3 cup', notes: 'Standard muffins' },
      { label: '10" x 15" jelly roll', value: '10 cups', notes: 'Rolled cakes, cookies' },
      { label: 'Half sheet pan (13x18")', value: 'N/A (flat)', notes: 'Cookies, sheet pan dinners' },
    ],
    tips: [
      'Two 8" round pans = one 9x13" rectangle (approximately)',
      'Fill pans 1/2 to 2/3 full to allow for rising',
      'Dark pans absorb more heat — reduce oven temp by 25°F',
      'Glass pans also absorb more heat — reduce temp by 25°F',
      'Adjust baking time when changing pan sizes: thinner layers bake faster',
    ],
    relatedSlugs: ['equivalents', 'can-sizes'],
  },
  {
    slug: 'pasta-portions',
    title: 'Pasta Serving Size Guide',
    description: 'How much pasta to cook per person. Dry pasta serving sizes for different shapes.',
    items: [
      { label: 'Spaghetti/linguine (dry)', value: '2 oz per person', notes: 'About the diameter of a quarter' },
      { label: 'Penne/rigatoni (dry)', value: '2 oz (3/4 cup) per person', notes: 'About 1 cup cooked' },
      { label: 'Elbow macaroni (dry)', value: '2 oz (1/2 cup) per person', notes: 'About 1 cup cooked' },
      { label: 'Egg noodles (dry)', value: '2 oz (1 cup) per person', notes: 'About 1 cup cooked' },
      { label: 'Orzo (dry)', value: '2 oz (1/3 cup) per person', notes: 'About 2/3 cup cooked' },
      { label: 'Fresh pasta', value: '3-4 oz per person', notes: 'Cooks faster, weighs more than dry' },
      { label: 'Dry pasta general rule', value: 'Doubles in volume when cooked', notes: '1 lb dry = 8 servings' },
      { label: '1 lb dry spaghetti', value: 'Serves 8 as a side, 4-5 as a main', notes: 'About 8 cups cooked' },
    ],
    tips: [
      'Use a kitchen scale for the most accurate portions',
      'A quarter-sized bunch of long pasta = one serving',
      'For hungry adults, plan 3-4 oz dry pasta per person as a main dish',
      'Save 1 cup of starchy pasta water before draining — it\'s great for sauces',
      'Salt your pasta water generously: it should taste like the sea',
    ],
    relatedSlugs: ['meat-portions', 'equivalents'],
  },
  {
    slug: 'meat-portions',
    title: 'Meat & Protein Serving Size Guide',
    description: 'How much meat to buy per person for dinner parties, BBQs, and everyday meals.',
    items: [
      { label: 'Boneless chicken breast', value: '6-8 oz raw per person', notes: 'About 4-5 oz cooked' },
      { label: 'Bone-in chicken pieces', value: '8-10 oz raw per person', notes: '2 thighs or 1 breast' },
      { label: 'Ground beef/turkey', value: '6-8 oz raw per person', notes: 'For burgers: 1/4 to 1/3 lb per patty' },
      { label: 'Steak (boneless)', value: '8-10 oz raw per person', notes: 'About 6-8 oz cooked' },
      { label: 'Bone-in steak', value: '12-16 oz raw per person', notes: 'Accounts for bone weight' },
      { label: 'Pork chops', value: '6-8 oz per person (boneless)', notes: '8-10 oz bone-in' },
      { label: 'Pork tenderloin', value: '6 oz raw per person', notes: '1 tenderloin serves 3-4' },
      { label: 'Whole turkey', value: '1-1.5 lbs per person', notes: '15 lb turkey serves 10-12' },
      { label: 'Fish fillet', value: '6-8 oz raw per person', notes: 'Skin-on fillets weigh more' },
      { label: 'Shrimp', value: '6-8 oz (about 8-10 large) per person', notes: 'Buy 25% more if shell-on' },
      { label: 'Pulled pork shoulder', value: '1/3 lb cooked per person', notes: 'Loses ~40% weight when cooked. Buy 1/2 lb raw per person.' },
      { label: 'Ribs (pork back)', value: '1 lb raw per person', notes: 'About 3-4 ribs per serving' },
    ],
    tips: [
      'Plan for more meat if no heavy side dishes are served',
      'Bone-in cuts need 30-50% more raw weight per person',
      'Meat shrinks 25-40% when cooked (varies by cut and method)',
      'For BBQs and buffets, plan 1/2 lb raw meat per person with sides',
      'Buy 10-15% extra for unexpected guests or leftovers',
    ],
    relatedSlugs: ['pasta-portions', 'produce-yields'],
  },
];

export function getMeasurementChartBySlug(slug: string): MeasurementChart | undefined {
  return measurementCharts.find((m) => m.slug === slug);
}

export function getAllMeasurementSlugs(): string[] {
  return measurementCharts.map((m) => m.slug);
}
