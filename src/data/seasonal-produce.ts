export interface ProduceItem {
  name: string;
  peakMonths: string[];
  benefits: string;
  commonUses: string[];
}

export interface SeasonalProduce {
  slug: string;
  season: string;
  description: string;
  produce: ProduceItem[];
}

export const seasonalProduce: SeasonalProduce[] = [
  {
    slug: 'spring',
    season: 'Spring',
    description: 'Spring brings a fresh wave of tender greens, herbs, and early vegetables after the long winter. This is the season of light, bright flavors and delicate textures.',
    produce: [
      {
        name: 'Asparagus',
        peakMonths: ['March', 'April', 'May'],
        benefits: 'Excellent source of folate, vitamins A, C, and K, and contains anti-inflammatory antioxidants.',
        commonUses: ['Roasted with olive oil and Parmesan', 'Grilled as a side dish', 'Added to spring risottos and pastas', 'Shaved raw into salads'],
      },
      {
        name: 'Peas (Sugar Snap and Snow)',
        peakMonths: ['April', 'May', 'June'],
        benefits: 'Rich in vitamin C, vitamin K, and plant-based protein with high fiber content.',
        commonUses: ['Eaten raw as a crunchy snack', 'Stir-fried in Asian dishes', 'Blended into spring pea soup', 'Tossed into pasta and risotto'],
      },
      {
        name: 'Radishes',
        peakMonths: ['March', 'April', 'May'],
        benefits: 'Low in calories and high in vitamin C. Contain compounds that may support digestive health.',
        commonUses: ['Sliced raw into salads and tacos', 'Roasted to mellow their peppery bite', 'Pickled as a condiment', 'Served with butter and sea salt (French style)'],
      },
      {
        name: 'Artichokes',
        peakMonths: ['March', 'April', 'May'],
        benefits: 'One of the highest-antioxidant vegetables. Rich in fiber, folate, and vitamins C and K.',
        commonUses: ['Steamed whole and served with drawn butter', 'Grilled and served with aioli', 'Added to dips and pasta dishes', 'Braised with lemon and garlic'],
      },
      {
        name: 'Strawberries',
        peakMonths: ['April', 'May', 'June'],
        benefits: 'Packed with vitamin C, manganese, and anthocyanins that support heart health.',
        commonUses: ['Eaten fresh or in fruit salads', 'Baked into shortcakes and pies', 'Blended into smoothies and jams', 'Sliced onto cereal and yogurt'],
      },
      {
        name: 'Spinach',
        peakMonths: ['March', 'April', 'May'],
        benefits: 'Loaded with iron, calcium, vitamins A, C, and K, and powerful antioxidants like lutein.',
        commonUses: ['Used raw in salads and wraps', 'Sauteed with garlic as a side dish', 'Added to smoothies for a nutrient boost', 'Folded into omelets, quiches, and dips'],
      },
      {
        name: 'Rhubarb',
        peakMonths: ['April', 'May', 'June'],
        benefits: 'Good source of vitamin K, calcium, and dietary fiber. Naturally very low in calories.',
        commonUses: ['Baked into pies and crisps with strawberries', 'Cooked into compotes and jams', 'Used in savory chutneys and sauces', 'Made into refreshing drinks and cocktails'],
      },
      {
        name: 'Fava Beans',
        peakMonths: ['April', 'May'],
        benefits: 'High in plant protein, fiber, folate, and iron. A staple in Mediterranean diets.',
        commonUses: ['Pureed into dips and spreads', 'Added to pasta and grain bowls', 'Mixed into salads with pecorino and mint', 'Sauteed with spring garlic and olive oil'],
      },
      {
        name: 'Green Onions (Scallions)',
        peakMonths: ['March', 'April', 'May'],
        benefits: 'Contain vitamins C and K and provide prebiotic fiber to support gut health.',
        commonUses: ['Used raw as a garnish for soups and tacos', 'Grilled whole until charred and tender', 'Added to stir-fries and fried rice', 'Mixed into pancake batter for scallion pancakes'],
      },
      {
        name: 'Mint',
        peakMonths: ['April', 'May', 'June'],
        benefits: 'Known for soothing digestive discomfort. Contains rosmarinic acid, a natural anti-inflammatory.',
        commonUses: ['Muddled into cocktails and mocktails', 'Mixed into tabbouleh and grain salads', 'Paired with lamb and peas in spring dishes', 'Infused into iced teas and lemonades'],
      },
      {
        name: 'Watercress',
        peakMonths: ['April', 'May'],
        benefits: 'Extremely nutrient-dense green with high levels of vitamins A, C, K, and cancer-fighting isothiocyanates.',
        commonUses: ['Used in salads and as a sandwich green', 'Blended into peppery soups', 'Added to smoothies and juices', 'Used as a peppery garnish for meats and fish'],
      },
    ],
  },
  {
    slug: 'summer',
    season: 'Summer',
    description: 'Summer is the peak of abundance with sun-ripened fruits, juicy tomatoes, sweet corn, and vibrant peppers. This is the season to eat fresh, cook outdoors, and savor bold, ripe flavors.',
    produce: [
      {
        name: 'Tomatoes',
        peakMonths: ['June', 'July', 'August', 'September'],
        benefits: 'Rich in lycopene, a powerful antioxidant linked to heart health. Also a good source of vitamins C and K.',
        commonUses: ['Sliced fresh in salads and sandwiches', 'Cooked into sauces, salsas, and soups', 'Roasted to concentrate sweetness', 'Dried or canned for year-round use'],
      },
      {
        name: 'Sweet Corn',
        peakMonths: ['July', 'August', 'September'],
        benefits: 'Good source of fiber, B vitamins, and antioxidants including lutein and zeaxanthin for eye health.',
        commonUses: ['Grilled on the cob with butter and salt', 'Cut off the cob for salads, chowders, and salsas', 'Made into cornbread and fritters', 'Added to succotash and stir-fries'],
      },
      {
        name: 'Zucchini and Summer Squash',
        peakMonths: ['June', 'July', 'August'],
        benefits: 'Very low in calories and rich in vitamin C, manganese, and dietary fiber.',
        commonUses: ['Spiralized into noodles (zoodles)', 'Grilled or roasted as a side dish', 'Baked into zucchini bread and muffins', 'Added to ratatouille and stir-fries'],
      },
      {
        name: 'Bell Peppers',
        peakMonths: ['July', 'August', 'September'],
        benefits: 'Red bell peppers contain more vitamin C than an orange. Rich in vitamin A and antioxidants.',
        commonUses: ['Sliced raw for snacking and salads', 'Roasted and peeled for sandwiches and sauces', 'Stuffed with rice, meat, or grains', 'Added to fajitas, stir-fries, and kebabs'],
      },
      {
        name: 'Peaches',
        peakMonths: ['June', 'July', 'August'],
        benefits: 'Good source of vitamins A and C, potassium, and dietary fiber. Contain phenolic compounds with anti-inflammatory properties.',
        commonUses: ['Eaten fresh and ripe out of hand', 'Grilled and served with ice cream', 'Baked into cobblers, pies, and crisps', 'Blended into smoothies and cocktails'],
      },
      {
        name: 'Watermelon',
        peakMonths: ['June', 'July', 'August'],
        benefits: 'Over 90% water, making it extremely hydrating. Contains lycopene, citrulline, and vitamins A and C.',
        commonUses: ['Sliced and eaten cold on hot days', 'Cubed into fruit salads with feta and mint', 'Blended into agua fresca and smoothies', 'Grilled for a caramelized twist'],
      },
      {
        name: 'Blueberries',
        peakMonths: ['June', 'July', 'August'],
        benefits: 'Among the highest antioxidant fruits. Rich in anthocyanins, vitamin C, vitamin K, and manganese.',
        commonUses: ['Eaten fresh as a snack or in cereal', 'Baked into muffins, pies, and pancakes', 'Added to smoothie bowls and yogurt', 'Made into jams and compotes'],
      },
      {
        name: 'Cucumbers',
        peakMonths: ['June', 'July', 'August'],
        benefits: 'Very hydrating with high water content. Provide vitamin K and small amounts of potassium and magnesium.',
        commonUses: ['Sliced into salads and tzatziki', 'Pickled into dill pickles and bread-and-butter pickles', 'Added to chilled soups like gazpacho', 'Infused into water for a refreshing drink'],
      },
      {
        name: 'Eggplant',
        peakMonths: ['July', 'August', 'September'],
        benefits: 'Contains nasunin, a potent antioxidant. Good source of fiber, manganese, and folate.',
        commonUses: ['Grilled or roasted for baba ganoush', 'Breaded and fried for eggplant Parmesan', 'Cubed into ratatouille and curries', 'Sliced into moussaka and caponata'],
      },
      {
        name: 'Green Beans',
        peakMonths: ['June', 'July', 'August'],
        benefits: 'Good source of vitamins A, C, and K, as well as folate and fiber.',
        commonUses: ['Steamed or blanched as a simple side', 'Roasted with garlic and almonds', 'Stir-fried in Asian preparations', 'Pickled into dilly beans'],
      },
      {
        name: 'Basil',
        peakMonths: ['June', 'July', 'August', 'September'],
        benefits: 'Contains essential oils with anti-inflammatory and antibacterial properties. Rich in vitamin K.',
        commonUses: ['Blended into fresh pesto', 'Layered in Caprese salads with tomato and mozzarella', 'Added to Thai curries and stir-fries', 'Infused into lemonade and cocktails'],
      },
      {
        name: 'Figs',
        peakMonths: ['August', 'September'],
        benefits: 'High in fiber, potassium, and calcium. Contain prebiotic properties that support gut health.',
        commonUses: ['Eaten fresh as a sweet snack', 'Served with cheese and prosciutto on appetizer plates', 'Baked into tarts and cakes', 'Made into jams and preserves'],
      },
    ],
  },
  {
    slug: 'fall',
    season: 'Fall',
    description: 'Fall brings hearty, warming produce perfect for roasting, baking, and slow cooking. Root vegetables, winter squash, and orchard fruits define this cozy, flavor-rich season.',
    produce: [
      {
        name: 'Butternut Squash',
        peakMonths: ['September', 'October', 'November'],
        benefits: 'Exceptionally high in vitamin A and beta-carotene. Good source of vitamin C, potassium, and fiber.',
        commonUses: ['Roasted and pureed into soup', 'Cubed and roasted with brown butter and sage', 'Used as a ravioli or pasta filling', 'Baked into gratins and casseroles'],
      },
      {
        name: 'Apples',
        peakMonths: ['September', 'October', 'November'],
        benefits: 'Rich in fiber (especially pectin), vitamin C, and polyphenol antioxidants. Linked to reduced risk of chronic disease.',
        commonUses: ['Eaten fresh or sliced with peanut butter', 'Baked into pies, crisps, and tarts', 'Pressed into fresh cider', 'Cooked into applesauce and butter'],
      },
      {
        name: 'Pumpkin',
        peakMonths: ['September', 'October', 'November'],
        benefits: 'Very high in vitamin A and beta-carotene. Good source of vitamin C, potassium, and fiber.',
        commonUses: ['Pureed for pies, breads, and muffins', 'Roasted in wedges as a savory side', 'Blended into creamy soups', 'Used in curries and risottos'],
      },
      {
        name: 'Sweet Potatoes',
        peakMonths: ['October', 'November', 'December'],
        benefits: 'One of the most nutritious root vegetables. Packed with beta-carotene, fiber, vitamins B6 and C, and potassium.',
        commonUses: ['Baked whole and topped with butter and cinnamon', 'Mashed as a side dish', 'Roasted in cubes for grain bowls', 'Made into sweet potato fries'],
      },
      {
        name: 'Cranberries',
        peakMonths: ['October', 'November', 'December'],
        benefits: 'Rich in proanthocyanidins that support urinary tract health. High in vitamin C and antioxidants.',
        commonUses: ['Cooked into cranberry sauce for holiday meals', 'Baked into breads, muffins, and scones', 'Dried and added to salads and trail mix', 'Made into juice and cocktails'],
      },
      {
        name: 'Pears',
        peakMonths: ['September', 'October', 'November'],
        benefits: 'Good source of fiber, vitamin C, and copper. Contain flavonoid antioxidants and anti-inflammatory phytonutrients.',
        commonUses: ['Eaten fresh when perfectly ripe', 'Poached in wine for an elegant dessert', 'Sliced into salads with blue cheese and walnuts', 'Baked into tarts and crisps'],
      },
      {
        name: 'Brussels Sprouts',
        peakMonths: ['October', 'November', 'December'],
        benefits: 'Exceptionally high in vitamins C and K. Contain glucosinolates linked to cancer prevention.',
        commonUses: ['Roasted until crispy and caramelized', 'Shaved raw into salads with Parmesan', 'Sauteed with bacon and balsamic glaze', 'Stir-fried with garlic and soy sauce'],
      },
      {
        name: 'Cauliflower',
        peakMonths: ['September', 'October', 'November'],
        benefits: 'High in vitamin C, vitamin K, and B vitamins. Contains sulforaphane, a compound studied for anti-cancer properties.',
        commonUses: ['Roasted whole or in florets with spices', 'Riced as a low-carb substitute for grain', 'Pureed into creamy soups', 'Used in cauliflower-crust pizza'],
      },
      {
        name: 'Beets',
        peakMonths: ['September', 'October', 'November'],
        benefits: 'Rich in nitrates that support blood pressure and exercise performance. High in folate, manganese, and fiber.',
        commonUses: ['Roasted and served in salads with goat cheese', 'Pickled as a tangy condiment', 'Blended into vibrant borscht soup', 'Grated raw into slaws'],
      },
      {
        name: 'Turnips',
        peakMonths: ['October', 'November', 'December'],
        benefits: 'Low in calories and high in vitamin C and fiber. Turnip greens are rich in vitamins A and K.',
        commonUses: ['Roasted alongside other root vegetables', 'Mashed as a lower-carb potato substitute', 'Diced into soups and stews', 'Pickled for a tangy side'],
      },
      {
        name: 'Parsnips',
        peakMonths: ['October', 'November', 'December'],
        benefits: 'High in fiber, folate, vitamin C, and potassium. Their sweetness intensifies after a frost.',
        commonUses: ['Roasted until caramelized and tender', 'Pureed into creamy soups', 'Added to root vegetable mashes', 'Sliced into chips and baked until crispy'],
      },
      {
        name: 'Persimmons',
        peakMonths: ['October', 'November', 'December'],
        benefits: 'Rich in vitamins A and C, manganese, and dietary fiber. Contain tannins with antioxidant activity.',
        commonUses: ['Eaten fresh when fully ripe and soft (Hachiya) or firm (Fuyu)', 'Sliced into salads with arugula and pomegranate', 'Baked into puddings, breads, and cookies', 'Dried as a sweet snack'],
      },
    ],
  },
  {
    slug: 'winter',
    season: 'Winter',
    description: 'Winter produce is built for storage and sustenance: hearty citrus fruits, sturdy root vegetables, and robust greens that thrive in the cold. These ingredients shine in warming soups, stews, and roasts.',
    produce: [
      {
        name: 'Citrus (Oranges, Grapefruits, Lemons)',
        peakMonths: ['December', 'January', 'February', 'March'],
        benefits: 'Outstanding source of vitamin C and immune-supporting antioxidants. Rich in flavonoids and dietary fiber.',
        commonUses: ['Eaten fresh or juiced for breakfast', 'Zested into baked goods and dressings', 'Segmented into salads with fennel and olives', 'Used in marinades, sauces, and cocktails'],
      },
      {
        name: 'Kale',
        peakMonths: ['November', 'December', 'January', 'February'],
        benefits: 'One of the most nutrient-dense foods. High in vitamins A, C, K, and minerals like calcium and iron.',
        commonUses: ['Massaged with olive oil and lemon for raw salads', 'Baked into crispy kale chips', 'Added to soups, stews, and smoothies', 'Sauteed with garlic as a side dish'],
      },
      {
        name: 'Pomegranates',
        peakMonths: ['November', 'December', 'January'],
        benefits: 'Arils are packed with punicalagins and anthocyanins, potent antioxidants. Rich in vitamin C and fiber.',
        commonUses: ['Seeds scattered over salads and grain bowls', 'Juiced for drinking or making sauces', 'Used as a garnish for Middle Eastern dishes', 'Mixed into yogurt and oatmeal'],
      },
      {
        name: 'Winter Squash (Acorn, Delicata, Spaghetti)',
        peakMonths: ['November', 'December', 'January', 'February'],
        benefits: 'High in beta-carotene, vitamin C, potassium, and fiber. Their hard shells allow months of storage.',
        commonUses: ['Roasted in halves or wedges with butter and spices', 'Scooped out as natural bowls for stuffing', 'Forked into spaghetti-like strands (spaghetti squash)', 'Pureed into soups and risottos'],
      },
      {
        name: 'Carrots',
        peakMonths: ['November', 'December', 'January', 'February', 'March'],
        benefits: 'Excellent source of beta-carotene (converted to vitamin A), biotin, vitamin K, and potassium.',
        commonUses: ['Roasted with honey and thyme', 'Shredded raw into slaws and salads', 'Pureed into carrot ginger soup', 'Used as the base for stocks, stews, and braises'],
      },
      {
        name: 'Leeks',
        peakMonths: ['November', 'December', 'January', 'February'],
        benefits: 'Good source of vitamin K, vitamin A, manganese, and prebiotic fiber that supports gut health.',
        commonUses: ['Used as the base for potato leek soup', 'Braised with butter and white wine', 'Added to quiches and savory tarts', 'Grilled or roasted as a side dish'],
      },
      {
        name: 'Cabbage',
        peakMonths: ['November', 'December', 'January', 'February', 'March'],
        benefits: 'Very high in vitamin C and vitamin K. Contains glucosinolates with anti-cancer properties. Extremely affordable.',
        commonUses: ['Shredded for coleslaw and slaws', 'Fermented into sauerkraut and kimchi', 'Braised with apples and vinegar', 'Used as wraps for stuffed cabbage rolls'],
      },
      {
        name: 'Celery Root (Celeriac)',
        peakMonths: ['November', 'December', 'January', 'February'],
        benefits: 'Good source of vitamin K, phosphorus, and vitamin C. Low in calories with a distinct celery flavor.',
        commonUses: ['Pureed into creamy soups and mashes', 'Shredded raw for celeri remoulade', 'Roasted in chunks alongside other root vegetables', 'Sliced thin for gratins'],
      },
      {
        name: 'Clementines and Mandarins',
        peakMonths: ['November', 'December', 'January', 'February'],
        benefits: 'Easy-to-peel citrus loaded with vitamin C. Lower in acid than oranges, making them popular with children.',
        commonUses: ['Peeled and eaten as a portable snack', 'Segmented into salads with fennel', 'Juiced for fresh beverages', 'Used in baking and desserts'],
      },
      {
        name: 'Rutabaga',
        peakMonths: ['November', 'December', 'January', 'February'],
        benefits: 'Good source of vitamin C, potassium, and manganese. Higher in nutrients than turnips with a sweeter flavor.',
        commonUses: ['Mashed as a lower-carb potato alternative', 'Roasted until caramelized', 'Diced into hearty soups and stews', 'Added to root vegetable gratins'],
      },
      {
        name: 'Collard Greens',
        peakMonths: ['December', 'January', 'February'],
        benefits: 'Extremely high in vitamins K, A, and C. Rich in calcium and contain cholesterol-lowering bile acid binding capacity.',
        commonUses: ['Slow-cooked Southern style with smoked ham hock', 'Used as a wrap substitute for tortillas', 'Sauteed with garlic and red pepper flakes', 'Added to soups and bean dishes'],
      },
      {
        name: 'Fennel',
        peakMonths: ['November', 'December', 'January', 'February'],
        benefits: 'Good source of vitamin C, potassium, and fiber. Contains anethole, which has anti-inflammatory properties.',
        commonUses: ['Shaved raw into salads with citrus and Parmesan', 'Roasted until caramelized and tender', 'Braised with white wine and broth', 'Used in Italian sausage and soups'],
      },
    ],
  },
];

export function getSeasonBySlug(slug: string): SeasonalProduce | undefined {
  return seasonalProduce.find((s) => s.slug === slug);
}

export function getAllSeasonSlugs(): string[] {
  return seasonalProduce.map((s) => s.slug);
}
