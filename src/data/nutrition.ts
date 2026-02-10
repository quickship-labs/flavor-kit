export interface NutritionTool {
  slug: string;
  title: string;
  description: string;
  inputs: { name: string; label: string; type: 'number' | 'select'; options?: string[]; unit?: string; placeholder?: string }[];
  tips: string[];
  relatedSlugs: string[];
}

export const nutritionTools: NutritionTool[] = [
  {
    slug: 'calorie-counter',
    title: 'Daily Calorie Counter',
    description: 'Estimate your daily calorie needs based on age, weight, height, and activity level using the Mifflin-St Jeor equation.',
    inputs: [
      { name: 'age', label: 'Age', type: 'number', unit: 'years', placeholder: '30' },
      { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female'] },
      { name: 'weight', label: 'Weight', type: 'number', unit: 'lbs', placeholder: '160' },
      { name: 'height', label: 'Height', type: 'number', unit: 'inches', placeholder: '68' },
      { name: 'activity', label: 'Activity Level', type: 'select', options: ['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active', 'Extremely Active'] },
    ],
    tips: [
      'These are estimates — individual metabolism varies',
      'To lose 1 lb/week, eat about 500 fewer calories per day',
      'To gain 1 lb/week, eat about 500 more calories per day',
      'Calorie needs decrease with age and increase with activity',
    ],
    relatedSlugs: ['macro-calculator', 'tdee-calculator', 'bmi-calculator'],
  },
  {
    slug: 'macro-calculator',
    title: 'Macronutrient Calculator',
    description: 'Calculate your ideal daily protein, carbs, and fat intake based on your calorie target and goals.',
    inputs: [
      { name: 'calories', label: 'Daily Calories', type: 'number', unit: 'kcal', placeholder: '2000' },
      { name: 'goal', label: 'Goal', type: 'select', options: ['Balanced', 'Low Carb', 'High Protein', 'Keto'] },
    ],
    tips: [
      'Balanced: 40% carbs, 30% protein, 30% fat',
      'Low Carb: 25% carbs, 40% protein, 35% fat',
      'High Protein: 30% carbs, 45% protein, 25% fat',
      'Keto: 5% carbs, 25% protein, 70% fat',
      '1g protein = 4 cal, 1g carbs = 4 cal, 1g fat = 9 cal',
    ],
    relatedSlugs: ['calorie-counter', 'portion-size', 'tdee-calculator'],
  },
  {
    slug: 'portion-size',
    title: 'Portion Size Guide',
    description: 'Visual portion size guide using everyday objects. Learn to estimate portions without a scale.',
    inputs: [],
    tips: [
      'Protein (3 oz): size of a deck of cards or your palm',
      'Grains (1 cup): size of your fist or a baseball',
      'Vegetables (1 cup): size of your fist',
      'Fruit (1 medium): size of a tennis ball',
      'Cheese (1.5 oz): size of 4 stacked dice',
      'Fats/oils (1 tsp): size of your fingertip',
      'Nut butter (2 tbsp): size of a ping pong ball',
      'A standard dinner plate should be: 1/2 vegetables, 1/4 protein, 1/4 grains',
    ],
    relatedSlugs: ['calorie-counter', 'macro-calculator'],
  },
  {
    slug: 'bmi-calculator',
    title: 'BMI Calculator',
    description: 'Calculate your Body Mass Index (BMI) based on height and weight. BMI is a screening tool, not a diagnostic measure.',
    inputs: [
      { name: 'weight', label: 'Weight', type: 'number', unit: 'lbs', placeholder: '160' },
      { name: 'height', label: 'Height', type: 'number', unit: 'inches', placeholder: '68' },
    ],
    tips: [
      'BMI under 18.5: Underweight',
      'BMI 18.5-24.9: Normal weight',
      'BMI 25-29.9: Overweight',
      'BMI 30+: Obese',
      'BMI does not account for muscle mass, bone density, or body composition',
      'Consult a healthcare provider for personalized health assessment',
    ],
    relatedSlugs: ['calorie-counter', 'tdee-calculator'],
  },
  {
    slug: 'tdee-calculator',
    title: 'TDEE Calculator',
    description: 'Calculate your Total Daily Energy Expenditure (TDEE) — the total calories you burn per day including activity.',
    inputs: [
      { name: 'age', label: 'Age', type: 'number', unit: 'years', placeholder: '30' },
      { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female'] },
      { name: 'weight', label: 'Weight', type: 'number', unit: 'lbs', placeholder: '160' },
      { name: 'height', label: 'Height', type: 'number', unit: 'inches', placeholder: '68' },
      { name: 'activity', label: 'Activity Level', type: 'select', options: ['Sedentary (office job)', 'Light (1-3 days/week)', 'Moderate (3-5 days/week)', 'Heavy (6-7 days/week)', 'Athlete (2x/day)'] },
    ],
    tips: [
      'TDEE = BMR × Activity Multiplier',
      'BMR (Basal Metabolic Rate) is calories burned at complete rest',
      'TDEE includes BMR + activity + digestion (thermic effect of food)',
      'To lose weight: eat below your TDEE. To gain: eat above.',
      'Track your actual weight changes over 2-4 weeks to calibrate your TDEE',
    ],
    relatedSlugs: ['calorie-counter', 'macro-calculator', 'bmi-calculator'],
  },
];

export function getNutritionToolBySlug(slug: string): NutritionTool | undefined {
  return nutritionTools.find((t) => t.slug === slug);
}

export function getAllNutritionToolSlugs(): string[] {
  return nutritionTools.map((t) => t.slug);
}
