export interface DonenessLevel {
  level: string;
  internalTemp: string;
  time: string;
}

export interface CookingMethod {
  method: string;
  temperature: string;
  timeRange: string;
  doneness: DonenessLevel[];
  instructions: string;
}

export interface CookingTime {
  slug: string;
  name: string;
  category: 'poultry' | 'beef' | 'pork' | 'seafood' | 'sides';
  description: string;
  methods: CookingMethod[];
  tips: string[];
  relatedSlugs: string[];
}

export const cookingTimes: CookingTime[] = [
  // ─── POULTRY ───────────────────────────────────────────────
  {
    slug: 'chicken-breast',
    name: 'Chicken Breast',
    category: 'poultry',
    description:
      'Boneless, skinless chicken breast is one of the most popular cuts of poultry. Proper cooking ensures juicy results while reaching a safe internal temperature of 165\u00B0F (74\u00B0C).',
    methods: [
      {
        method: 'Oven',
        temperature: '425\u00B0F / 220\u00B0C',
        timeRange: '18-25 minutes',
        doneness: [
          {
            level: 'Fully Cooked',
            internalTemp: '165\u00B0F / 74\u00B0C',
            time: '18-22 min (6-8 oz breast)',
          },
          {
            level: 'Fully Cooked (thick cut)',
            internalTemp: '165\u00B0F / 74\u00B0C',
            time: '22-25 min (8-12 oz breast)',
          },
        ],
        instructions:
          'Preheat oven to 425\u00B0F. Place chicken breasts on a lined baking sheet. Season as desired. Bake until internal temperature reaches 165\u00B0F. Let rest 5 minutes before slicing.',
      },
      {
        method: 'Stovetop',
        temperature: 'Medium-High Heat',
        timeRange: '12-16 minutes',
        doneness: [
          {
            level: 'Fully Cooked',
            internalTemp: '165\u00B0F / 74\u00B0C',
            time: '6-8 min per side',
          },
        ],
        instructions:
          'Heat oil in a skillet over medium-high heat. Cook chicken 6-8 minutes per side without moving it until golden and cooked through. For even cooking, pound breasts to uniform thickness before cooking.',
      },
      {
        method: 'Grill',
        temperature: '425-450\u00B0F / 220-230\u00B0C (direct heat)',
        timeRange: '12-18 minutes',
        doneness: [
          {
            level: 'Fully Cooked',
            internalTemp: '165\u00B0F / 74\u00B0C',
            time: '6-9 min per side',
          },
        ],
        instructions:
          'Preheat grill to medium-high. Oil the grates. Grill chicken 6-9 minutes per side with the lid closed. Avoid pressing down on the chicken to retain juices. Let rest 5 minutes.',
      },
      {
        method: 'Instant Pot',
        temperature: 'High Pressure',
        timeRange: '8-12 minutes + natural release',
        doneness: [
          {
            level: 'Fully Cooked (fresh)',
            internalTemp: '165\u00B0F / 74\u00B0C',
            time: '8-10 min high pressure + 5 min natural release',
          },
          {
            level: 'Fully Cooked (frozen)',
            internalTemp: '165\u00B0F / 74\u00B0C',
            time: '12-15 min high pressure + 5 min natural release',
          },
        ],
        instructions:
          'Place chicken in the Instant Pot with 1 cup of liquid. Seal and cook on high pressure. Allow 5 minutes natural release, then quick release remaining pressure. Shred or slice as desired.',
      },
    ],
    tips: [
      'Pound chicken to even thickness (about 3/4 inch) for uniform cooking.',
      'Brine for 30 minutes in salted water to keep the meat moist.',
      'Let chicken rest for 5 minutes after cooking\u2014internal temp will rise 5-10\u00B0F during rest.',
      'Use an instant-read thermometer inserted into the thickest part for accuracy.',
    ],
    relatedSlugs: ['chicken-thighs', 'whole-chicken'],
  },
  {
    slug: 'chicken-thighs',
    name: 'Chicken Thighs',
    category: 'poultry',
    description:
      'Chicken thighs are a forgiving, flavorful dark-meat cut. While safe at 165\u00B0F (74\u00B0C), they taste best when cooked to 175-185\u00B0F (79-85\u00B0C) to render the fat and connective tissue.',
    methods: [
      {
        method: 'Oven',
        temperature: '425\u00B0F / 220\u00B0C',
        timeRange: '25-35 minutes',
        doneness: [
          {
            level: 'Fully Cooked (boneless)',
            internalTemp: '175-185\u00B0F / 79-85\u00B0C',
            time: '20-25 min',
          },
          {
            level: 'Fully Cooked (bone-in, skin-on)',
            internalTemp: '175-185\u00B0F / 79-85\u00B0C',
            time: '30-35 min',
          },
        ],
        instructions:
          'Preheat oven to 425\u00B0F. Arrange thighs skin-side up on a baking sheet. Season generously. Bake until skin is crispy and internal temperature reaches at least 175\u00B0F for best texture.',
      },
      {
        method: 'Stovetop',
        temperature: 'Medium Heat',
        timeRange: '14-20 minutes',
        doneness: [
          {
            level: 'Fully Cooked (boneless)',
            internalTemp: '175-185\u00B0F / 79-85\u00B0C',
            time: '5-6 min per side',
          },
          {
            level: 'Fully Cooked (bone-in)',
            internalTemp: '175-185\u00B0F / 79-85\u00B0C',
            time: '7-10 min per side',
          },
        ],
        instructions:
          'Heat oil in a skillet over medium heat. Place thighs skin-side down and cook without moving for 7-10 minutes until skin is deeply golden. Flip and finish cooking through.',
      },
      {
        method: 'Grill',
        temperature: '400-425\u00B0F / 200-220\u00B0C (medium-high)',
        timeRange: '16-24 minutes',
        doneness: [
          {
            level: 'Fully Cooked (boneless)',
            internalTemp: '175-185\u00B0F / 79-85\u00B0C',
            time: '5-7 min per side',
          },
          {
            level: 'Fully Cooked (bone-in)',
            internalTemp: '175-185\u00B0F / 79-85\u00B0C',
            time: '8-12 min per side',
          },
        ],
        instructions:
          'Preheat grill to medium-high. Grill bone-in thighs skin-side down first for 8-12 minutes, then flip and cook until done. For boneless, grill 5-7 minutes per side. Watch for flare-ups from dripping fat.',
      },
    ],
    tips: [
      'Dark meat is more forgiving than breast\u2014it stays moist even if slightly overcooked.',
      'For crispy skin, pat the skin completely dry before seasoning.',
      'Cook to 175-185\u00B0F for the best texture, even though 165\u00B0F is technically safe.',
      'Score bone-in thighs to help them cook more evenly.',
    ],
    relatedSlugs: ['chicken-breast', 'whole-chicken'],
  },
  {
    slug: 'whole-chicken',
    name: 'Whole Chicken',
    category: 'poultry',
    description:
      'A whole roasted chicken is a versatile centerpiece. The key is getting both white and dark meat to the right temperature: 165\u00B0F (74\u00B0C) at the thickest part of the thigh.',
    methods: [
      {
        method: 'Oven (Roasting)',
        temperature: '425\u00B0F / 220\u00B0C',
        timeRange: '1-1.5 hours',
        doneness: [
          {
            level: 'Fully Cooked (3-4 lb)',
            internalTemp: '165\u00B0F / 74\u00B0C (thigh)',
            time: '50-60 min',
          },
          {
            level: 'Fully Cooked (4-5 lb)',
            internalTemp: '165\u00B0F / 74\u00B0C (thigh)',
            time: '60-75 min',
          },
          {
            level: 'Fully Cooked (5-7 lb)',
            internalTemp: '165\u00B0F / 74\u00B0C (thigh)',
            time: '75-90 min',
          },
        ],
        instructions:
          'Preheat oven to 425\u00B0F. Pat chicken dry, season inside and out, and truss if desired. Place breast-side up on a rack in a roasting pan. Roast until thigh reaches 165\u00B0F. Rest 15 minutes before carving.',
      },
      {
        method: 'Slow Cooker',
        temperature: 'Low / High setting',
        timeRange: '4-8 hours',
        doneness: [
          {
            level: 'Fully Cooked (Low)',
            internalTemp: '165\u00B0F / 74\u00B0C',
            time: '6-8 hours on Low',
          },
          {
            level: 'Fully Cooked (High)',
            internalTemp: '165\u00B0F / 74\u00B0C',
            time: '4-5 hours on High',
          },
        ],
        instructions:
          'Place crumpled foil balls or vegetables at the bottom of the slow cooker to elevate the chicken. Season the chicken and place breast-side up. Cook on Low 6-8 hours or High 4-5 hours. Skin will not be crispy; broil for 3-5 minutes afterward if desired.',
      },
    ],
    tips: [
      'Let the chicken come to room temperature for 30 minutes before roasting for more even cooking.',
      'Trussing the legs helps the bird cook more evenly.',
      'For crispy skin, pat the chicken very dry and optionally air-dry uncovered in the fridge overnight.',
      'Always measure temperature at the thickest part of the thigh, avoiding the bone.',
      'Rest the chicken for 15-20 minutes before carving to allow juices to redistribute.',
    ],
    relatedSlugs: ['chicken-breast', 'chicken-thighs', 'turkey'],
  },
  {
    slug: 'turkey',
    name: 'Turkey',
    category: 'poultry',
    description:
      'Whole turkey is a holiday staple. Cooking time depends heavily on weight. The breast should reach 165\u00B0F (74\u00B0C) and the thigh 175\u00B0F (79\u00B0C) for best results.',
    methods: [
      {
        method: 'Oven (by weight)',
        temperature: '325\u00B0F / 165\u00B0C',
        timeRange: '2.5-4.5 hours',
        doneness: [
          {
            level: 'Fully Cooked (8-12 lb, unstuffed)',
            internalTemp: '165\u00B0F / 74\u00B0C (breast)',
            time: '2.5-3 hours',
          },
          {
            level: 'Fully Cooked (12-16 lb, unstuffed)',
            internalTemp: '165\u00B0F / 74\u00B0C (breast)',
            time: '3-3.75 hours',
          },
          {
            level: 'Fully Cooked (16-20 lb, unstuffed)',
            internalTemp: '165\u00B0F / 74\u00B0C (breast)',
            time: '3.75-4.25 hours',
          },
          {
            level: 'Fully Cooked (20-24 lb, unstuffed)',
            internalTemp: '165\u00B0F / 74\u00B0C (breast)',
            time: '4.25-4.75 hours',
          },
        ],
        instructions:
          'Preheat oven to 325\u00B0F. Place turkey breast-side up on a rack in a roasting pan. Tuck wings under and tent with foil for the first two-thirds of cooking. Remove foil for the last hour to brown. Estimate 13-15 minutes per pound for unstuffed turkey. Rest 30 minutes before carving.',
      },
      {
        method: 'Deep-Fry',
        temperature: '350\u00B0F / 175\u00B0C (oil)',
        timeRange: '35-55 minutes',
        doneness: [
          {
            level: 'Fully Cooked (10-12 lb)',
            internalTemp: '165\u00B0F / 74\u00B0C (breast)',
            time: '35-42 min (3-3.5 min per lb)',
          },
          {
            level: 'Fully Cooked (12-15 lb)',
            internalTemp: '165\u00B0F / 74\u00B0C (breast)',
            time: '42-52 min (3-3.5 min per lb)',
          },
        ],
        instructions:
          'Use a propane turkey fryer outdoors only. Determine oil amount by water displacement method. Heat oil to 350\u00B0F. Slowly lower the completely thawed, dry turkey into the oil. Fry 3-3.5 minutes per pound. Remove when breast reaches 165\u00B0F. Rest 20 minutes.',
      },
    ],
    tips: [
      'Allow 1-1.5 pounds of whole turkey per guest when planning portions.',
      'Thaw frozen turkey in the refrigerator: allow 24 hours per 4-5 pounds.',
      'Never stuff a turkey for deep-frying\u2014and ensure it is completely thawed and dry to prevent oil splatter.',
      'A stuffed turkey requires approximately 15-20 extra minutes per pound versus unstuffed.',
      'Use a probe thermometer left in the thigh for the most accurate roasting results.',
    ],
    relatedSlugs: ['whole-chicken', 'chicken-breast'],
  },

  // ─── BEEF ──────────────────────────────────────────────────
  {
    slug: 'beef-roast',
    name: 'Beef Roast',
    category: 'beef',
    description:
      'Beef roast covers cuts like chuck roast, rib roast, and top round. The ideal method and temperature depend on whether you have a tender or tough cut.',
    methods: [
      {
        method: 'Oven',
        temperature: '325\u00B0F / 165\u00B0C (low and slow) or 450\u00B0F / 230\u00B0C (sear then drop)',
        timeRange: '1.5-4 hours depending on size and cut',
        doneness: [
          {
            level: 'Rare',
            internalTemp: '120-125\u00B0F / 49-52\u00B0C',
            time: '15 min per lb at 325\u00B0F',
          },
          {
            level: 'Medium-Rare',
            internalTemp: '130-135\u00B0F / 54-57\u00B0C',
            time: '17 min per lb at 325\u00B0F',
          },
          {
            level: 'Medium',
            internalTemp: '135-145\u00B0F / 57-63\u00B0C',
            time: '20 min per lb at 325\u00B0F',
          },
          {
            level: 'Medium-Well',
            internalTemp: '150-155\u00B0F / 66-68\u00B0C',
            time: '23 min per lb at 325\u00B0F',
          },
          {
            level: 'Well-Done',
            internalTemp: '160\u00B0F+ / 71\u00B0C+',
            time: '25+ min per lb at 325\u00B0F',
          },
        ],
        instructions:
          'For tender cuts (rib roast, tenderloin): Preheat oven to 450\u00B0F, sear for 15 minutes, then reduce to 325\u00B0F and roast to desired doneness. For tough cuts (chuck): Braise at 325\u00B0F covered with liquid for 3-4 hours until fork tender. Always rest 15-20 minutes before carving.',
      },
      {
        method: 'Slow Cooker',
        temperature: 'Low / High setting',
        timeRange: '4-10 hours',
        doneness: [
          {
            level: 'Fork-Tender (Low)',
            internalTemp: '200-205\u00B0F / 93-96\u00B0C (braised)',
            time: '8-10 hours on Low',
          },
          {
            level: 'Fork-Tender (High)',
            internalTemp: '200-205\u00B0F / 93-96\u00B0C (braised)',
            time: '4-6 hours on High',
          },
        ],
        instructions:
          'Best for tough cuts like chuck roast. Sear the roast on all sides in a hot pan first. Place in slow cooker with onions, garlic, broth, and seasonings. Cook on Low 8-10 hours or High 4-6 hours until fork tender and easily shredded.',
      },
    ],
    tips: [
      'Sear the roast in a hot pan before oven or slow cooker for a better flavor crust.',
      'Remove the roast from the oven when it is 5-10\u00B0F below your target\u2014it will continue to rise during rest.',
      'Tough cuts (chuck, brisket, bottom round) need low-and-slow or braising; tender cuts (rib, tenderloin) benefit from dry roasting.',
      'Use a leave-in probe thermometer for the most accurate results.',
      'Always slice against the grain for more tender bites.',
    ],
    relatedSlugs: ['steak', 'pork-tenderloin'],
  },
  {
    slug: 'steak',
    name: 'Steak',
    category: 'beef',
    description:
      'Steak doneness is determined by internal temperature. Popular cuts include ribeye, New York strip, filet mignon, and sirloin. Thickness matters\u2014these times are for 1-1.5 inch steaks.',
    methods: [
      {
        method: 'Stovetop (Cast Iron)',
        temperature: 'High Heat (searing)',
        timeRange: '6-12 minutes total',
        doneness: [
          {
            level: 'Rare',
            internalTemp: '120-125\u00B0F / 49-52\u00B0C',
            time: '2-3 min per side',
          },
          {
            level: 'Medium-Rare',
            internalTemp: '130-135\u00B0F / 54-57\u00B0C',
            time: '3-4 min per side',
          },
          {
            level: 'Medium',
            internalTemp: '135-145\u00B0F / 57-63\u00B0C',
            time: '4-5 min per side',
          },
          {
            level: 'Medium-Well',
            internalTemp: '150-155\u00B0F / 66-68\u00B0C',
            time: '5-6 min per side',
          },
          {
            level: 'Well-Done',
            internalTemp: '160\u00B0F+ / 71\u00B0C+',
            time: '6+ min per side',
          },
        ],
        instructions:
          'Bring steak to room temperature 30-45 minutes before cooking. Pat dry and season with salt and pepper. Heat a cast-iron skillet until smoking. Sear each side for the specified time. Add butter, garlic, and thyme in the last minute and baste. Rest 5-10 minutes.',
      },
      {
        method: 'Grill',
        temperature: '450-500\u00B0F / 230-260\u00B0C (direct high heat)',
        timeRange: '8-14 minutes total',
        doneness: [
          {
            level: 'Rare',
            internalTemp: '120-125\u00B0F / 49-52\u00B0C',
            time: '3-4 min per side',
          },
          {
            level: 'Medium-Rare',
            internalTemp: '130-135\u00B0F / 54-57\u00B0C',
            time: '4-5 min per side',
          },
          {
            level: 'Medium',
            internalTemp: '135-145\u00B0F / 57-63\u00B0C',
            time: '5-6 min per side',
          },
          {
            level: 'Medium-Well',
            internalTemp: '150-155\u00B0F / 66-68\u00B0C',
            time: '6-7 min per side',
          },
          {
            level: 'Well-Done',
            internalTemp: '160\u00B0F+ / 71\u00B0C+',
            time: '7+ min per side',
          },
        ],
        instructions:
          'Preheat grill to high. Oil the grates. Grill over direct heat, flipping once. For crosshatch marks, rotate 45 degrees halfway through each side. Use a thermometer to check doneness. Rest 5-10 minutes.',
      },
      {
        method: 'Oven (Reverse Sear)',
        temperature: '250\u00B0F / 120\u00B0C then high sear',
        timeRange: '30-50 minutes + 2-3 min sear',
        doneness: [
          {
            level: 'Rare',
            internalTemp: '115\u00B0F / 46\u00B0C (before sear)',
            time: '25-30 min in oven, then sear 1 min per side',
          },
          {
            level: 'Medium-Rare',
            internalTemp: '120-125\u00B0F / 49-52\u00B0C (before sear)',
            time: '30-40 min in oven, then sear 1 min per side',
          },
          {
            level: 'Medium',
            internalTemp: '130-135\u00B0F / 54-57\u00B0C (before sear)',
            time: '40-50 min in oven, then sear 1 min per side',
          },
        ],
        instructions:
          'Best for thick steaks (1.5 inches+). Place seasoned steak on a wire rack over a baking sheet. Bake at 250\u00B0F until 10-15\u00B0F below your target temperature. Remove and sear in a ripping-hot cast-iron skillet for about 1 minute per side. Rest 5 minutes.',
      },
    ],
    tips: [
      'Always let steak rest after cooking\u2014juices redistribute and internal temperature rises 5-10\u00B0F.',
      'Pat the surface dry before searing for a better Maillard crust.',
      'The reverse-sear method gives the most edge-to-edge even doneness for thick steaks.',
      'Salt steaks at least 40 minutes before cooking (or immediately before) for best results.',
    ],
    relatedSlugs: ['beef-roast', 'pork-chops'],
  },

  // ─── PORK ──────────────────────────────────────────────────
  {
    slug: 'pork-chops',
    name: 'Pork Chops',
    category: 'pork',
    description:
      'Pork chops are a quick-cooking cut best served at 145\u00B0F (63\u00B0C) with a 3-minute rest, per USDA guidelines. Bone-in chops are more forgiving than boneless.',
    methods: [
      {
        method: 'Oven',
        temperature: '400\u00B0F / 200\u00B0C',
        timeRange: '12-20 minutes',
        doneness: [
          {
            level: 'Medium (slightly pink center)',
            internalTemp: '145\u00B0F / 63\u00B0C',
            time: '12-15 min (1-inch boneless)',
          },
          {
            level: 'Medium (slightly pink center)',
            internalTemp: '145\u00B0F / 63\u00B0C',
            time: '15-20 min (1-inch bone-in)',
          },
          {
            level: 'Well-Done',
            internalTemp: '160\u00B0F / 71\u00B0C',
            time: '18-25 min',
          },
        ],
        instructions:
          'Preheat oven to 400\u00B0F. Season pork chops and optionally sear for 2-3 minutes per side in a hot oven-safe skillet first. Transfer to the oven and bake until internal temperature reaches 145\u00B0F. Rest 3 minutes.',
      },
      {
        method: 'Stovetop',
        temperature: 'Medium-High Heat',
        timeRange: '8-14 minutes',
        doneness: [
          {
            level: 'Medium (slightly pink center)',
            internalTemp: '145\u00B0F / 63\u00B0C',
            time: '4-5 min per side (boneless)',
          },
          {
            level: 'Medium (slightly pink center)',
            internalTemp: '145\u00B0F / 63\u00B0C',
            time: '5-7 min per side (bone-in)',
          },
        ],
        instructions:
          'Heat oil in a skillet over medium-high heat. Sear chops for 4-7 minutes per side until golden and cooked through. Add butter, garlic, and herbs in the last 2 minutes for extra flavor. Rest 3 minutes before serving.',
      },
      {
        method: 'Grill',
        temperature: '400-450\u00B0F / 200-230\u00B0C (medium-high)',
        timeRange: '8-14 minutes',
        doneness: [
          {
            level: 'Medium (slightly pink center)',
            internalTemp: '145\u00B0F / 63\u00B0C',
            time: '4-5 min per side (boneless)',
          },
          {
            level: 'Medium (slightly pink center)',
            internalTemp: '145\u00B0F / 63\u00B0C',
            time: '5-7 min per side (bone-in)',
          },
        ],
        instructions:
          'Preheat grill to medium-high. Oil the grates. Grill chops for 4-7 minutes per side. Avoid moving them excessively to get good grill marks. Remove at 145\u00B0F internal temperature and rest 3 minutes.',
      },
    ],
    tips: [
      'The USDA updated its recommendation for pork: 145\u00B0F with a 3-minute rest is safe and yields juicy meat.',
      'Brine pork chops for 30 minutes to 4 hours in a salt-sugar solution for extra moisture.',
      'Bone-in chops retain moisture better than boneless during cooking.',
      'Avoid overcooking\u2014pork chops go from perfect to dry very quickly past 150\u00B0F.',
    ],
    relatedSlugs: ['pork-tenderloin', 'steak'],
  },
  {
    slug: 'pork-tenderloin',
    name: 'Pork Tenderloin',
    category: 'pork',
    description:
      'Pork tenderloin is the leanest, most tender pork cut. It cooks quickly and should reach 145\u00B0F (63\u00B0C) with a 3-minute rest. Typical weight is 1-1.5 pounds.',
    methods: [
      {
        method: 'Oven',
        temperature: '425\u00B0F / 220\u00B0C',
        timeRange: '18-25 minutes',
        doneness: [
          {
            level: 'Medium (slightly pink)',
            internalTemp: '145\u00B0F / 63\u00B0C',
            time: '18-22 min (1 lb)',
          },
          {
            level: 'Medium (slightly pink)',
            internalTemp: '145\u00B0F / 63\u00B0C',
            time: '22-25 min (1.5 lb)',
          },
          {
            level: 'Well-Done',
            internalTemp: '160\u00B0F / 71\u00B0C',
            time: '25-30 min',
          },
        ],
        instructions:
          'Preheat oven to 425\u00B0F. Sear the tenderloin in a hot oven-safe skillet for 2-3 minutes on each of the 3-4 sides. Transfer to oven and roast until 145\u00B0F internal temperature. Rest 5-10 minutes, then slice into medallions.',
      },
      {
        method: 'Grill',
        temperature: '400-450\u00B0F / 200-230\u00B0C (medium-high, indirect)',
        timeRange: '15-25 minutes',
        doneness: [
          {
            level: 'Medium (slightly pink)',
            internalTemp: '145\u00B0F / 63\u00B0C',
            time: '15-20 min',
          },
          {
            level: 'Well-Done',
            internalTemp: '160\u00B0F / 71\u00B0C',
            time: '20-25 min',
          },
        ],
        instructions:
          'Sear tenderloin over direct high heat for 2-3 minutes per side. Move to indirect heat, close the lid, and cook until internal temperature reaches 145\u00B0F. Rest 5-10 minutes before slicing.',
      },
    ],
    tips: [
      'Remove the silver skin before cooking\u2014it does not render down and becomes chewy.',
      'Searing before roasting creates a flavorful crust on this lean cut.',
      'Because it is so lean, pork tenderloin dries out easily\u2014do not exceed 145-150\u00B0F.',
      'Slice into 1/2-inch medallions for serving after resting.',
    ],
    relatedSlugs: ['pork-chops', 'chicken-breast'],
  },

  // ─── SEAFOOD ───────────────────────────────────────────────
  {
    slug: 'salmon',
    name: 'Salmon',
    category: 'seafood',
    description:
      'Salmon is a rich, fatty fish that can be cooked to a range of doneness. The FDA recommends 145\u00B0F (63\u00B0C), while many chefs prefer 120-125\u00B0F (49-52\u00B0C) for medium doneness with a silky center.',
    methods: [
      {
        method: 'Oven',
        temperature: '400\u00B0F / 200\u00B0C',
        timeRange: '10-15 minutes',
        doneness: [
          {
            level: 'Medium (translucent center)',
            internalTemp: '120-125\u00B0F / 49-52\u00B0C',
            time: '8-10 min',
          },
          {
            level: 'Medium-Well',
            internalTemp: '130-140\u00B0F / 54-60\u00B0C',
            time: '10-12 min',
          },
          {
            level: 'Well-Done (FDA recommended)',
            internalTemp: '145\u00B0F / 63\u00B0C',
            time: '12-15 min',
          },
        ],
        instructions:
          'Preheat oven to 400\u00B0F. Place salmon skin-side down on a lined baking sheet. Season with oil, salt, pepper, and lemon. Bake until desired doneness. The fish should flake easily with a fork when done.',
      },
      {
        method: 'Stovetop',
        temperature: 'Medium-High Heat',
        timeRange: '6-10 minutes',
        doneness: [
          {
            level: 'Medium (translucent center)',
            internalTemp: '120-125\u00B0F / 49-52\u00B0C',
            time: '4 min skin-side + 2-3 min flesh-side',
          },
          {
            level: 'Well-Done',
            internalTemp: '145\u00B0F / 63\u00B0C',
            time: '4-5 min per side',
          },
        ],
        instructions:
          'Heat oil in a non-stick or cast-iron skillet over medium-high heat. Place salmon skin-side down and press gently for 30 seconds. Cook 4 minutes on skin side until crispy, then flip and cook 2-4 minutes more. The skin should release easily when ready to flip.',
      },
      {
        method: 'Grill',
        temperature: '400-450\u00B0F / 200-230\u00B0C (medium-high)',
        timeRange: '6-10 minutes',
        doneness: [
          {
            level: 'Medium',
            internalTemp: '120-125\u00B0F / 49-52\u00B0C',
            time: '3-4 min per side',
          },
          {
            level: 'Well-Done',
            internalTemp: '145\u00B0F / 63\u00B0C',
            time: '4-5 min per side',
          },
        ],
        instructions:
          'Oil the grates well. Place salmon skin-side down on the grill. Cook for 4-5 minutes, then carefully flip with a fish spatula and cook 3-4 more minutes. Alternatively, use a cedar plank soaked in water for 1 hour for smoke flavor.',
      },
    ],
    tips: [
      'Look for the white albumin (protein) appearing on the surface\u2014a sign it is close to done.',
      'For crispy skin, start skin-side down and do not move the fillet until it releases easily.',
      'Wild salmon cooks faster and is leaner than farmed; reduce time by 1-2 minutes.',
      'Remove salmon from heat when 5\u00B0F below your target\u2014it will carry over.',
    ],
    relatedSlugs: ['shrimp', 'chicken-breast'],
  },
  {
    slug: 'shrimp',
    name: 'Shrimp',
    category: 'seafood',
    description:
      'Shrimp cook in just minutes and go from perfect to rubbery very quickly. They are done when they turn pink and form a C shape. An overcooked shrimp curls into a tight O.',
    methods: [
      {
        method: 'Stovetop (Saut\u00E9)',
        temperature: 'Medium-High Heat',
        timeRange: '3-5 minutes',
        doneness: [
          {
            level: 'Fully Cooked',
            internalTemp: '120\u00B0F / 49\u00B0C (opaque throughout)',
            time: '1-2 min per side (large/jumbo)',
          },
          {
            level: 'Fully Cooked',
            internalTemp: '120\u00B0F / 49\u00B0C (opaque throughout)',
            time: '1 min per side (medium)',
          },
        ],
        instructions:
          'Heat oil or butter in a skillet over medium-high heat. Add shrimp in a single layer without crowding. Cook 1-2 minutes per side until pink and opaque. Remove immediately to prevent overcooking.',
      },
      {
        method: 'Grill',
        temperature: '400-450\u00B0F / 200-230\u00B0C (medium-high)',
        timeRange: '4-6 minutes',
        doneness: [
          {
            level: 'Fully Cooked',
            internalTemp: '120\u00B0F / 49\u00B0C (opaque throughout)',
            time: '2-3 min per side (large/jumbo)',
          },
        ],
        instructions:
          'Thread shrimp onto skewers (soak wooden skewers 30 minutes first). Grill over medium-high direct heat for 2-3 minutes per side. Shrimp are done when pink and slightly charred. Remove immediately.',
      },
      {
        method: 'Oven (Roasted)',
        temperature: '400\u00B0F / 200\u00B0C',
        timeRange: '6-8 minutes',
        doneness: [
          {
            level: 'Fully Cooked',
            internalTemp: '120\u00B0F / 49\u00B0C (opaque throughout)',
            time: '6-8 min (large, no flip needed)',
          },
        ],
        instructions:
          'Preheat oven to 400\u00B0F. Toss shrimp with oil and seasonings on a baking sheet in a single layer. Roast for 6-8 minutes until pink and curled. No flipping necessary.',
      },
    ],
    tips: [
      'C-shaped shrimp are perfectly cooked; O-shaped shrimp are overcooked.',
      'Devein shrimp before cooking for better presentation and texture.',
      'Pat shrimp dry before cooking to get a good sear instead of steaming.',
      'Cook shrimp in batches if necessary\u2014overcrowding the pan causes steaming rather than searing.',
    ],
    relatedSlugs: ['salmon', 'pasta'],
  },

  // ─── SIDES ─────────────────────────────────────────────────
  {
    slug: 'pasta',
    name: 'Pasta',
    category: 'sides',
    description:
      'Dried pasta cooking times vary by shape and thickness. Always cook in well-salted boiling water and test 1-2 minutes before the package time for al dente texture.',
    methods: [
      {
        method: 'Stovetop (by type)',
        temperature: 'Rolling Boil (212\u00B0F / 100\u00B0C)',
        timeRange: '2-14 minutes depending on shape',
        doneness: [
          {
            level: 'Al Dente \u2014 Angel Hair / Capellini',
            internalTemp: 'N/A',
            time: '2-3 min',
          },
          {
            level: 'Al Dente \u2014 Spaghetti',
            internalTemp: 'N/A',
            time: '8-10 min',
          },
          {
            level: 'Al Dente \u2014 Linguine / Fettuccine',
            internalTemp: 'N/A',
            time: '9-11 min',
          },
          {
            level: 'Al Dente \u2014 Penne',
            internalTemp: 'N/A',
            time: '10-12 min',
          },
          {
            level: 'Al Dente \u2014 Rigatoni',
            internalTemp: 'N/A',
            time: '11-13 min',
          },
          {
            level: 'Al Dente \u2014 Farfalle (Bowties)',
            internalTemp: 'N/A',
            time: '10-12 min',
          },
          {
            level: 'Al Dente \u2014 Orzo',
            internalTemp: 'N/A',
            time: '8-10 min',
          },
          {
            level: 'Al Dente \u2014 Macaroni (Elbow)',
            internalTemp: 'N/A',
            time: '7-9 min',
          },
        ],
        instructions:
          'Bring a large pot of water to a rolling boil. Add salt generously (1-2 tablespoons per pound of pasta). Add pasta and stir immediately. Cook uncovered, stirring occasionally. Test 1-2 minutes before the package time for al dente. Reserve 1 cup of pasta water before draining.',
      },
    ],
    tips: [
      'Use at least 4-6 quarts of water per pound of pasta to prevent sticking.',
      'Salt the water generously\u2014it should taste like the sea.',
      'Never add oil to the cooking water; it prevents sauce from adhering to the pasta.',
      'Reserve pasta water\u2014its starch helps emulsify and thicken sauces.',
      'If finishing pasta in a sauce, pull it 1-2 minutes early and let it finish cooking in the sauce with pasta water.',
    ],
    relatedSlugs: ['shrimp', 'vegetables-roasted'],
  },
  {
    slug: 'rice',
    name: 'Rice',
    category: 'sides',
    description:
      'Rice cooking times and water ratios vary by type. The absorption method is most common for home cooking. All rice should be covered and undisturbed while simmering.',
    methods: [
      {
        method: 'Stovetop (by type)',
        temperature: 'Bring to boil, then Low simmer',
        timeRange: '12-50 minutes depending on type',
        doneness: [
          {
            level: 'White Rice (long grain)',
            internalTemp: 'N/A \u2014 1:1.5 water ratio',
            time: '15-18 min simmer + 5 min rest',
          },
          {
            level: 'Jasmine Rice',
            internalTemp: 'N/A \u2014 1:1.25 water ratio',
            time: '12-15 min simmer + 10 min rest',
          },
          {
            level: 'Basmati Rice',
            internalTemp: 'N/A \u2014 1:1.5 water ratio',
            time: '15-18 min simmer + 5 min rest',
          },
          {
            level: 'Brown Rice',
            internalTemp: 'N/A \u2014 1:2 water ratio',
            time: '40-50 min simmer + 10 min rest',
          },
          {
            level: 'Sushi Rice (short grain)',
            internalTemp: 'N/A \u2014 1:1.2 water ratio',
            time: '15-18 min simmer + 10 min rest',
          },
          {
            level: 'Wild Rice',
            internalTemp: 'N/A \u2014 1:3 water ratio',
            time: '45-55 min simmer',
          },
        ],
        instructions:
          'Rinse rice under cold water until the water runs clear. Combine rice and water in a pot. Bring to a boil, then reduce to the lowest simmer. Cover with a tight-fitting lid and cook without lifting the lid for the specified time. Remove from heat and let rest with the lid on for 5-10 minutes. Fluff with a fork.',
      },
    ],
    tips: [
      'Rinsing rice removes excess starch and prevents sticky, gummy results (except for sushi rice where you want some stickiness).',
      'Do not lift the lid during cooking\u2014steam is essential to the absorption method.',
      'Toasting rice in butter or oil for 1-2 minutes before adding water adds a nutty depth of flavor.',
      'The resting period after cooking is critical\u2014it lets the remaining moisture distribute evenly.',
      'Fluff with a fork, never stir with a spoon, to avoid breaking the grains.',
    ],
    relatedSlugs: ['pasta', 'vegetables-roasted'],
  },
  {
    slug: 'potatoes-baked',
    name: 'Baked Potatoes',
    category: 'sides',
    description:
      'Baked potatoes are done when the internal temperature reaches 205-212\u00B0F (96-100\u00B0C) and a fork slides in easily. Russet (Idaho) potatoes are the classic choice for baking.',
    methods: [
      {
        method: 'Oven',
        temperature: '400\u00B0F / 200\u00B0C',
        timeRange: '45-60 minutes',
        doneness: [
          {
            level: 'Fully Cooked (medium potato)',
            internalTemp: '205-212\u00B0F / 96-100\u00B0C',
            time: '45-50 min',
          },
          {
            level: 'Fully Cooked (large potato)',
            internalTemp: '205-212\u00B0F / 96-100\u00B0C',
            time: '55-65 min',
          },
        ],
        instructions:
          'Preheat oven to 400\u00B0F. Scrub potatoes clean, dry, and poke several holes with a fork. Rub with oil and salt for crispy skin. Place directly on the oven rack (with a tray below to catch drips). Bake until fork-tender. Slice open immediately to release steam.',
      },
      {
        method: 'Microwave',
        temperature: 'High Power',
        timeRange: '5-10 minutes',
        doneness: [
          {
            level: 'Fully Cooked (1 potato)',
            internalTemp: '205-212\u00B0F / 96-100\u00B0C',
            time: '5-7 min',
          },
          {
            level: 'Fully Cooked (2 potatoes)',
            internalTemp: '205-212\u00B0F / 96-100\u00B0C',
            time: '8-10 min',
          },
        ],
        instructions:
          'Scrub and poke potatoes with a fork. Place on a microwave-safe plate. Microwave on high for 5 minutes, flip, and continue in 1-minute intervals until fork-tender. Let rest 2 minutes. Skin will not be crispy; optionally finish in a 450\u00B0F oven for 5-10 minutes for texture.',
      },
      {
        method: 'Air Fryer',
        temperature: '400\u00B0F / 200\u00B0C',
        timeRange: '35-45 minutes',
        doneness: [
          {
            level: 'Fully Cooked (medium potato)',
            internalTemp: '205-212\u00B0F / 96-100\u00B0C',
            time: '35-40 min',
          },
          {
            level: 'Fully Cooked (large potato)',
            internalTemp: '205-212\u00B0F / 96-100\u00B0C',
            time: '40-45 min',
          },
        ],
        instructions:
          'Poke potatoes with a fork. Rub with oil and salt. Place in the air fryer basket\u2014do not overcrowd. Air fry at 400\u00B0F for 35-45 minutes, flipping halfway. Skin will be extra crispy. Test with a fork for tenderness.',
      },
    ],
    tips: [
      'Use Russet potatoes\u2014their starchy flesh bakes up fluffy.',
      'Poking holes prevents steam buildup and potential bursting.',
      'Do not wrap in foil if you want crispy skin\u2014foil steams the potato.',
      'Slice open immediately after baking to release steam and prevent a gummy texture.',
    ],
    relatedSlugs: ['potatoes-boiled', 'vegetables-roasted'],
  },
  {
    slug: 'potatoes-boiled',
    name: 'Boiled Potatoes',
    category: 'sides',
    description:
      'Boiled potatoes are the base for mashed potatoes, potato salad, and many side dishes. Start in cold, salted water and cook until fork-tender.',
    methods: [
      {
        method: 'Stovetop (by preparation)',
        temperature: 'Bring to boil, then medium simmer',
        timeRange: '10-25 minutes',
        doneness: [
          {
            level: 'Fork-Tender (cubed, 1-inch pieces)',
            internalTemp: 'N/A',
            time: '10-15 min',
          },
          {
            level: 'Fork-Tender (halved, medium)',
            internalTemp: 'N/A',
            time: '15-20 min',
          },
          {
            level: 'Fork-Tender (whole, small/new potatoes)',
            internalTemp: 'N/A',
            time: '15-20 min',
          },
          {
            level: 'Fork-Tender (whole, medium-large)',
            internalTemp: 'N/A',
            time: '20-25 min',
          },
          {
            level: 'For Mashing',
            internalTemp: 'N/A',
            time: '15-20 min (cubed), until very tender',
          },
        ],
        instructions:
          'Place potatoes in a pot and cover with cold water by 1 inch. Add 1-2 teaspoons of salt per quart of water. Bring to a boil, then reduce to a steady simmer. Cook until a fork or knife slides in easily. Drain immediately.',
      },
    ],
    tips: [
      'Start in cold water so the potatoes cook evenly from the outside in.',
      'Cut potatoes to uniform size for even cooking.',
      'For mashed potatoes, use Yukon Gold or Russets\u2014Yukon Gold for creamy, Russets for fluffy.',
      'Do not overcook or the potatoes will become waterlogged and fall apart.',
      'For potato salad, use waxy potatoes (red or new potatoes) that hold their shape.',
    ],
    relatedSlugs: ['potatoes-baked', 'vegetables-roasted'],
  },
  {
    slug: 'eggs-boiled',
    name: 'Boiled Eggs',
    category: 'sides',
    description:
      'Boiled egg doneness depends on precise timing. The difference between a soft, jammy, and hard-boiled yolk is just a few minutes. Start with eggs in cold water or lower into boiling water.',
    methods: [
      {
        method: 'Stovetop (Cold Start)',
        temperature: 'Bring to boil, then cover and remove from heat',
        timeRange: '4-14 minutes',
        doneness: [
          {
            level: 'Soft-Boiled (runny yolk)',
            internalTemp: 'N/A',
            time: 'Boil, cover, rest 4-5 min',
          },
          {
            level: 'Medium-Boiled (jammy yolk)',
            internalTemp: 'N/A',
            time: 'Boil, cover, rest 6-8 min',
          },
          {
            level: 'Hard-Boiled (fully set yolk)',
            internalTemp: 'N/A',
            time: 'Boil, cover, rest 10-12 min',
          },
          {
            level: 'Very Hard-Boiled (dry, crumbly yolk)',
            internalTemp: 'N/A',
            time: 'Boil, cover, rest 13-14 min',
          },
        ],
        instructions:
          'Place eggs in a single layer in a pot. Cover with cold water by 1 inch. Bring to a full rolling boil over high heat. As soon as the water boils, remove from heat and cover with a lid. Let sit for the desired time. Transfer eggs immediately to an ice bath for at least 5 minutes to stop cooking.',
      },
      {
        method: 'Stovetop (Boiling Water Start)',
        temperature: 'Gentle Boil (212\u00B0F / 100\u00B0C)',
        timeRange: '6-13 minutes',
        doneness: [
          {
            level: 'Soft-Boiled (runny yolk)',
            internalTemp: 'N/A',
            time: '6-7 min in boiling water',
          },
          {
            level: 'Medium-Boiled (jammy yolk)',
            internalTemp: 'N/A',
            time: '8-9 min in boiling water',
          },
          {
            level: 'Hard-Boiled (fully set yolk)',
            internalTemp: 'N/A',
            time: '11-13 min in boiling water',
          },
        ],
        instructions:
          'Bring a pot of water to a gentle boil. Carefully lower eggs into the water with a spoon or spider strainer. Reduce to a gentle simmer and cook for the desired time. Transfer to an ice bath immediately. The boiling water start method produces more consistent results because timing begins at a known temperature.',
      },
    ],
    tips: [
      'Use an ice bath immediately after cooking to stop carryover cooking and make peeling easier.',
      'Older eggs (7-10 days old) peel more easily than very fresh eggs.',
      'The boiling water start method is more precise because every cook starts at the same temperature.',
      'For meal prep, hard-boiled eggs keep in the refrigerator for up to 7 days (unpeeled).',
      'A green ring around the yolk means the egg was overcooked\u2014it is still safe but less appealing.',
    ],
    relatedSlugs: ['chicken-breast', 'potatoes-boiled'],
  },
  {
    slug: 'vegetables-roasted',
    name: 'Roasted Vegetables',
    category: 'sides',
    description:
      'Roasting vegetables at high heat caramelizes their natural sugars and creates crispy edges. Cooking time varies significantly by vegetable density and size.',
    methods: [
      {
        method: 'Oven (by vegetable type)',
        temperature: '425\u00B0F / 220\u00B0C',
        timeRange: '10-45 minutes depending on vegetable',
        doneness: [
          {
            level: 'Tender-Crisp \u2014 Asparagus (thin)',
            internalTemp: 'N/A',
            time: '10-12 min',
          },
          {
            level: 'Tender-Crisp \u2014 Green Beans',
            internalTemp: 'N/A',
            time: '15-18 min',
          },
          {
            level: 'Tender-Crisp \u2014 Bell Peppers (strips)',
            internalTemp: 'N/A',
            time: '15-20 min',
          },
          {
            level: 'Tender-Crisp \u2014 Zucchini / Summer Squash',
            internalTemp: 'N/A',
            time: '15-20 min',
          },
          {
            level: 'Tender \u2014 Broccoli (florets)',
            internalTemp: 'N/A',
            time: '18-22 min',
          },
          {
            level: 'Tender \u2014 Cauliflower (florets)',
            internalTemp: 'N/A',
            time: '20-25 min',
          },
          {
            level: 'Tender \u2014 Brussels Sprouts (halved)',
            internalTemp: 'N/A',
            time: '20-25 min',
          },
          {
            level: 'Tender \u2014 Carrots (1/2-inch pieces)',
            internalTemp: 'N/A',
            time: '25-30 min',
          },
          {
            level: 'Tender \u2014 Sweet Potatoes (1-inch cubes)',
            internalTemp: 'N/A',
            time: '25-35 min',
          },
          {
            level: 'Tender \u2014 Butternut Squash (1-inch cubes)',
            internalTemp: 'N/A',
            time: '30-40 min',
          },
          {
            level: 'Tender \u2014 Beets (1-inch cubes)',
            internalTemp: 'N/A',
            time: '35-45 min',
          },
        ],
        instructions:
          'Preheat oven to 425\u00B0F. Cut vegetables into uniform pieces. Toss with olive oil, salt, and pepper. Spread in a single layer on a lined baking sheet\u2014do not overcrowd. Roast, tossing halfway through, until edges are caramelized and vegetables are fork-tender.',
      },
    ],
    tips: [
      'Do not overcrowd the pan\u2014vegetables steam instead of roast when too close together. Use multiple sheets if needed.',
      'Group vegetables with similar cooking times together on the same sheet.',
      'Cut dense vegetables smaller and soft vegetables larger for even cooking when roasting together.',
      'Place cut-side down for Brussels sprouts, broccoli, and cauliflower to maximize caramelization.',
      'Toss with seasonings after roasting for more vibrant flavors, or add garlic in the last 5 minutes to prevent burning.',
    ],
    relatedSlugs: ['potatoes-baked', 'rice'],
  },
  {
    slug: 'bread',
    name: 'Bread',
    category: 'sides',
    description:
      'Baking bread requires precise oven temperatures and timing. Internal temperature of 190-210\u00B0F (88-99\u00B0C) indicates a fully baked loaf, depending on the type.',
    methods: [
      {
        method: 'Oven (by type)',
        temperature: '350-475\u00B0F / 175-245\u00B0C',
        timeRange: '12-45 minutes depending on type',
        doneness: [
          {
            level: 'Done \u2014 Dinner Rolls',
            internalTemp: '190\u00B0F / 88\u00B0C',
            time: '12-18 min at 375\u00B0F / 190\u00B0C',
          },
          {
            level: 'Done \u2014 Sandwich Bread (loaf)',
            internalTemp: '195-200\u00B0F / 90-93\u00B0C',
            time: '25-35 min at 350\u00B0F / 175\u00B0C',
          },
          {
            level: 'Done \u2014 French / Italian Bread',
            internalTemp: '200-205\u00B0F / 93-96\u00B0C',
            time: '20-30 min at 425\u00B0F / 220\u00B0C',
          },
          {
            level: 'Done \u2014 Sourdough Boule',
            internalTemp: '205-210\u00B0F / 96-99\u00B0C',
            time: '30-40 min at 450\u00B0F / 230\u00B0C (20 min covered, then uncovered)',
          },
          {
            level: 'Done \u2014 Focaccia',
            internalTemp: '200-205\u00B0F / 93-96\u00B0C',
            time: '20-25 min at 425\u00B0F / 220\u00B0C',
          },
          {
            level: 'Done \u2014 No-Knead Bread (Dutch oven)',
            internalTemp: '205-210\u00B0F / 96-99\u00B0C',
            time: '30 min covered + 15 min uncovered at 450\u00B0F / 230\u00B0C',
          },
        ],
        instructions:
          'Preheat the oven (and Dutch oven if using) for at least 30 minutes at the target temperature. Slash the top of artisan loaves for controlled expansion. Bake until golden brown and the internal temperature reaches the specified range. The bread should sound hollow when tapped on the bottom. Cool on a wire rack for at least 15-30 minutes before slicing.',
      },
    ],
    tips: [
      'An instant-read thermometer is the most reliable way to check bread doneness.',
      'A Dutch oven traps steam in the first half of baking, creating a crispy, professional crust.',
      'Let bread cool completely before slicing\u2014cutting hot bread compresses the crumb and makes it gummy.',
      'For a crustier loaf, place a pan of water on the lower oven rack to create steam.',
      'Enriched breads (with butter, eggs, or sugar) bake at lower temperatures than lean breads.',
    ],
    relatedSlugs: ['pasta', 'eggs-boiled'],
  },
];

// ─── HELPER FUNCTIONS ────────────────────────────────────────

export function getCookingTimeBySlug(slug: string): CookingTime | undefined {
  return cookingTimes.find((item) => item.slug === slug);
}

export function getAllCookingTimeSlugs(): string[] {
  return cookingTimes.map((item) => item.slug);
}

export function getCookingTimesByCategory(
  category: CookingTime['category']
): CookingTime[] {
  return cookingTimes.filter((item) => item.category === category);
}
