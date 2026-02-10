import { QuizQuestion, QuizResult } from '@/lib/quiz-engine';

export const cookingQuizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'It\'s Friday night and you have the kitchen to yourself. What are you making?',
    options: [
      {
        text: 'A well-organized meal prep spread for the entire week ahead',
        scores: { 'home-chef': 3, 'comfort-food-lover': 1 },
      },
      {
        text: 'Something I\'ve never tried before from a cuisine I just discovered',
        scores: { 'adventurous-cook': 3, 'gourmet-enthusiast': 1 },
      },
      {
        text: 'A big pot of my grandmother\'s famous stew with fresh bread',
        scores: { 'comfort-food-lover': 3, 'home-chef': 1 },
      },
      {
        text: 'A multi-course tasting menu with wine pairings',
        scores: { 'gourmet-enthusiast': 3, 'adventurous-cook': 1 },
      },
    ],
  },
  {
    id: 'q2',
    question: 'You\'re at a farmers market. What catches your eye first?',
    options: [
      {
        text: 'The seasonal staples I need to restock: onions, garlic, herbs, and fresh eggs',
        scores: { 'home-chef': 3, 'comfort-food-lover': 1 },
      },
      {
        text: 'An unusual vegetable I\'ve never seen before with a handwritten sign explaining how to cook it',
        scores: { 'adventurous-cook': 3, 'gourmet-enthusiast': 1 },
      },
      {
        text: 'A stand selling fresh-baked pies and handmade pasta',
        scores: { 'comfort-food-lover': 3, 'home-chef': 1 },
      },
      {
        text: 'Heirloom tomatoes, artisanal cheeses, and specialty oils and vinegars',
        scores: { 'gourmet-enthusiast': 3, 'adventurous-cook': 1 },
      },
    ],
  },
  {
    id: 'q3',
    question: 'How do you feel about following recipes?',
    options: [
      {
        text: 'I follow them closely the first time, then adapt them to suit my family',
        scores: { 'home-chef': 3, 'comfort-food-lover': 1 },
      },
      {
        text: 'Recipes are a starting point — I love substituting ingredients and improvising',
        scores: { 'adventurous-cook': 3, 'gourmet-enthusiast': 1 },
      },
      {
        text: 'I stick to the tried-and-true recipes passed down through my family',
        scores: { 'comfort-food-lover': 3, 'home-chef': 1 },
      },
      {
        text: 'I study technique-driven cookbooks and focus on mastering the method behind each dish',
        scores: { 'gourmet-enthusiast': 3, 'adventurous-cook': 1 },
      },
    ],
  },
  {
    id: 'q4',
    question: 'Your spice cabinet is getting full. Which section takes up the most room?',
    options: [
      {
        text: 'The essentials that never let me down: garlic powder, onion powder, paprika, Italian seasoning, and cumin',
        scores: { 'home-chef': 3, 'comfort-food-lover': 1 },
      },
      {
        text: 'Exotic finds from international grocery stores: sumac, za\'atar, gochugaru, and Sichuan peppercorns',
        scores: { 'adventurous-cook': 3, 'gourmet-enthusiast': 1 },
      },
      {
        text: 'Warming baking spices: cinnamon, nutmeg, allspice, and vanilla extract',
        scores: { 'comfort-food-lover': 3, 'home-chef': 1 },
      },
      {
        text: 'Specialty finishing salts, whole spices I toast and grind myself, and saffron threads',
        scores: { 'gourmet-enthusiast': 3, 'adventurous-cook': 1 },
      },
    ],
  },
  {
    id: 'q5',
    question: 'What kitchen gadget would you be most excited to receive as a gift?',
    options: [
      {
        text: 'A high-quality set of meal prep containers and a label maker',
        scores: { 'home-chef': 3, 'comfort-food-lover': 1 },
      },
      {
        text: 'A fermentation crock or a hand-cranked pasta machine from a different country',
        scores: { 'adventurous-cook': 3, 'gourmet-enthusiast': 1 },
      },
      {
        text: 'A large, heavy Dutch oven or a slow cooker',
        scores: { 'comfort-food-lover': 3, 'home-chef': 1 },
      },
      {
        text: 'A sous vide immersion circulator or a precision kitchen scale',
        scores: { 'gourmet-enthusiast': 3, 'adventurous-cook': 1 },
      },
    ],
  },
  {
    id: 'q6',
    question: 'You\'re hosting dinner for friends. What\'s your approach?',
    options: [
      {
        text: 'Plan a balanced menu, prep everything in advance, and have the table set before anyone arrives',
        scores: { 'home-chef': 3, 'gourmet-enthusiast': 1 },
      },
      {
        text: 'Surprise everyone with a themed dinner from a cuisine none of us have tried before',
        scores: { 'adventurous-cook': 3, 'comfort-food-lover': 1 },
      },
      {
        text: 'Make my crowd-pleasing favorites so everyone feels at home and goes back for seconds',
        scores: { 'comfort-food-lover': 3, 'home-chef': 1 },
      },
      {
        text: 'Plate each course like a restaurant and introduce each dish with what inspired it',
        scores: { 'gourmet-enthusiast': 3, 'adventurous-cook': 1 },
      },
    ],
  },
  {
    id: 'q7',
    question: 'What best describes your weeknight cooking style?',
    options: [
      {
        text: 'Efficient and organized — I batch cook on Sundays and reheat during the week',
        scores: { 'home-chef': 3, 'comfort-food-lover': 1 },
      },
      {
        text: 'Spontaneous — I open the fridge and invent something with whatever I find',
        scores: { 'adventurous-cook': 3, 'home-chef': 1 },
      },
      {
        text: 'Simple and satisfying — pasta, soup, or a hearty one-pot meal I know by heart',
        scores: { 'comfort-food-lover': 3, 'adventurous-cook': 1 },
      },
      {
        text: 'Even a Tuesday dinner gets a properly reduced sauce and a fresh herb garnish',
        scores: { 'gourmet-enthusiast': 3, 'home-chef': 1 },
      },
    ],
  },
  {
    id: 'q8',
    question: 'You\'re watching food content online. What do you gravitate toward?',
    options: [
      {
        text: 'Practical meal planning tips, pantry organization, and budget-friendly batch cooking',
        scores: { 'home-chef': 3, 'comfort-food-lover': 1 },
      },
      {
        text: 'Street food tours, regional cooking traditions, and unusual ingredient deep dives',
        scores: { 'adventurous-cook': 3, 'gourmet-enthusiast': 1 },
      },
      {
        text: 'Nostalgic home cooking, cast iron tutorials, and hearty recipes that feed a crowd',
        scores: { 'comfort-food-lover': 3, 'home-chef': 1 },
      },
      {
        text: 'Chef technique breakdowns, Michelin-star kitchen tours, and plating masterclasses',
        scores: { 'gourmet-enthusiast': 3, 'adventurous-cook': 1 },
      },
    ],
  },
  {
    id: 'q9',
    question: 'How do you handle a dish that doesn\'t turn out the way you expected?',
    options: [
      {
        text: 'Figure out what went wrong, take notes, and adjust the recipe for next time',
        scores: { 'home-chef': 3, 'gourmet-enthusiast': 1 },
      },
      {
        text: 'Get creative and try to rescue it by adding unexpected ingredients or changing the concept entirely',
        scores: { 'adventurous-cook': 3, 'home-chef': 1 },
      },
      {
        text: 'Shrug it off and make a backup comfort meal I know will always work',
        scores: { 'comfort-food-lover': 3, 'adventurous-cook': 1 },
      },
      {
        text: 'Analyze the technique that failed, research the science behind it, and try again immediately',
        scores: { 'gourmet-enthusiast': 3, 'home-chef': 1 },
      },
    ],
  },
  {
    id: 'q10',
    question: 'What\'s your dream food experience?',
    options: [
      {
        text: 'Running a well-stocked home kitchen where I can feed family and friends every day',
        scores: { 'home-chef': 3, 'comfort-food-lover': 1 },
      },
      {
        text: 'Traveling the world and learning to cook local dishes from home cooks in every country',
        scores: { 'adventurous-cook': 3, 'gourmet-enthusiast': 1 },
      },
      {
        text: 'A cozy cabin with a wood-fired stove, a big table, and all my favorite recipes',
        scores: { 'comfort-food-lover': 3, 'home-chef': 1 },
      },
      {
        text: 'Staging at a world-class restaurant to learn from the best chefs on the planet',
        scores: { 'gourmet-enthusiast': 3, 'adventurous-cook': 1 },
      },
    ],
  },
];

export const cookingQuizResults: QuizResult[] = [
  {
    id: 'home-chef',
    title: 'The Home Chef',
    description: 'You are the steady, organized heartbeat of your kitchen. You value efficiency, consistency, and feeding the people you love with well-planned, reliably delicious meals. You keep a stocked pantry, a running grocery list, and always have a plan for dinner. Your cooking is the kind that makes a house feel like a home.',
    traits: [
      'Organized and methodical — you plan meals ahead and batch cook like a pro',
      'Resourceful with pantry staples and leftovers, minimizing waste',
      'Reliable and consistent — your go-to dishes always come out perfectly',
      'Practical and budget-conscious without sacrificing flavor',
    ],
    tips: [
      'Challenge yourself by learning one new technique each month, such as making homemade pasta or perfecting a sourdough loaf',
      'Rotate your weekly meal plan seasonally to keep things fresh and take advantage of peak produce',
      'Invest in a quality knife and cutting board — they will speed up your prep and last for years',
      'Try theme nights (Taco Tuesday, Stir-Fry Friday) to add variety while keeping the planning simple',
    ],
    funFact: 'Studies show that people who cook at home at least five times a week consume significantly fewer calories, less sugar, and less fat than those who rely on takeout — and they spend about 50 percent less on food.',
  },
  {
    id: 'adventurous-cook',
    title: 'The Adventurous Cook',
    description: 'You treat your kitchen like a laboratory for flavor exploration. No cuisine is too unfamiliar, no ingredient too strange, and no technique too challenging to try at least once. You are driven by curiosity and inspired by the food traditions of cultures around the world. Every meal is a chance to discover something new.',
    traits: [
      'Endlessly curious — you seek out unfamiliar ingredients and global recipes',
      'Fearless in the kitchen, willing to experiment and embrace the unexpected',
      'Inspired by travel, street food, and regional culinary traditions',
      'Creative and improvisational, often inventing dishes on the fly',
    ],
    tips: [
      'Build a global pantry with staples from different cuisines: miso paste, coconut milk, harissa, fish sauce, and gochujang are great starting points',
      'Visit international grocery stores regularly — they are treasure troves of authentic ingredients at great prices',
      'Keep a cooking journal to document your experiments so you can recreate your best inventions',
      'Try fermenting at home — kimchi, sauerkraut, or kombucha are excellent beginner projects that open up a whole new world of flavor',
    ],
    funFact: 'There are an estimated 10,000 to 30,000 edible plant species on Earth, but humans regularly consume fewer than 200 of them. Every new ingredient you try helps expand that horizon.',
  },
  {
    id: 'comfort-food-lover',
    title: 'The Comfort Food Lover',
    description: 'For you, cooking is an act of love and nostalgia. You are drawn to the recipes that carry memories — the dishes that warm you from the inside out and bring people together around the table. You believe the best food is the kind that makes you close your eyes, take a deep breath, and feel completely at home.',
    traits: [
      'Emotionally connected to food — recipes carry stories and family traditions',
      'Drawn to warming, hearty dishes like stews, casseroles, and baked goods',
      'A generous cook who loves feeding others and seeing their faces light up',
      'Values simplicity and soul over complexity and showmanship',
    ],
    tips: [
      'Document your family recipes in writing before they are lost — record the stories behind them too',
      'Experiment with healthier twists on your comfort classics, like using Greek yogurt in place of sour cream or adding extra vegetables to stews',
      'Try making your favorite restaurant comfort foods at home — homemade versions often taste better and cost a fraction of the price',
      'Host a potluck where everyone brings a dish from their own family tradition to discover new comfort foods',
    ],
    funFact: 'Research in psychology shows that comfort food genuinely improves mood and reduces feelings of loneliness. The emotional warmth from familiar foods activates the same brain regions as physical warmth.',
  },
  {
    id: 'gourmet-enthusiast',
    title: 'The Gourmet Enthusiast',
    description: 'You approach cooking as both an art and a science. Every detail matters: the quality of ingredients, the precision of technique, the balance of flavors on the plate, and the beauty of the presentation. You are not content with merely good — you aim for extraordinary. Your kitchen is your studio, and every dish is your canvas.',
    traits: [
      'Technique-driven and detail-oriented, always striving for perfection',
      'Passionate about premium, seasonal, and artisanal ingredients',
      'Inspired by restaurant culture, culinary trends, and the science of cooking',
      'Meticulous about plating, garnishing, and the complete dining experience',
    ],
    tips: [
      'Practice one classical French mother sauce until you can make it from memory — it will elevate everything you cook',
      'Invest in a good instant-read thermometer and a precision scale to bring scientific accuracy to your cooking',
      'Explore the science behind techniques you already use by reading books on food chemistry and culinary physics',
      'Host a progressive dinner party where each course uses a different cooking technique to showcase your range',
    ],
    funFact: 'The Maillard reaction — the chemical process responsible for the golden crust on seared steak, toasted bread, and roasted coffee — involves over 600 different chemical compounds and is considered one of the most complex reactions in all of food science.',
  },
];

export function getCookingQuizResultById(id: string): QuizResult | undefined {
  return cookingQuizResults.find((r) => r.id === id);
}

export function getAllCookingQuizResultIds(): string[] {
  return cookingQuizResults.map((r) => r.id);
}
