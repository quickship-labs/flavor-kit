'use client';

import { useState } from 'react';

interface InputConfig {
  name: string;
  label: string;
  type: 'number' | 'select';
  options?: string[];
  unit?: string;
  placeholder?: string;
}

interface Props {
  slug: string;
  inputs: InputConfig[];
}

export default function NutritionCalculator({ slug, inputs }: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [result, setResult] = useState<string | null>(null);

  const updateValue = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const calculate = () => {
    if (slug === 'calorie-counter' || slug === 'tdee-calculator') {
      const age = parseFloat(values.age || '0');
      const weight = parseFloat(values.weight || '0') * 0.453592; // lbs to kg
      const height = parseFloat(values.height || '0') * 2.54; // inches to cm
      const gender = values.gender || 'Male';

      if (!age || !weight || !height) { setResult('Please fill in all fields.'); return; }

      // Mifflin-St Jeor
      let bmr = gender === 'Male'
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;

      const activity = values.activity || 'Sedentary';
      const multipliers: Record<string, number> = {
        'Sedentary': 1.2, 'Sedentary (office job)': 1.2,
        'Lightly Active': 1.375, 'Light (1-3 days/week)': 1.375,
        'Moderately Active': 1.55, 'Moderate (3-5 days/week)': 1.55,
        'Very Active': 1.725, 'Heavy (6-7 days/week)': 1.725,
        'Extremely Active': 1.9, 'Athlete (2x/day)': 1.9,
      };
      const tdee = bmr * (multipliers[activity] || 1.2);

      if (slug === 'tdee-calculator') {
        setResult(`Your BMR: ${Math.round(bmr)} calories/day\nYour TDEE: ${Math.round(tdee)} calories/day\n\nTo lose weight: ${Math.round(tdee - 500)} cal/day\nTo maintain: ${Math.round(tdee)} cal/day\nTo gain weight: ${Math.round(tdee + 500)} cal/day`);
      } else {
        setResult(`Estimated daily calories: ${Math.round(tdee)}\n\nTo lose 1 lb/week: ${Math.round(tdee - 500)} cal/day\nTo maintain weight: ${Math.round(tdee)} cal/day\nTo gain 1 lb/week: ${Math.round(tdee + 500)} cal/day`);
      }
    } else if (slug === 'macro-calculator') {
      const calories = parseFloat(values.calories || '0');
      if (!calories) { setResult('Please enter your daily calories.'); return; }

      const goal = values.goal || 'Balanced';
      const ratios: Record<string, [number, number, number]> = {
        'Balanced': [0.4, 0.3, 0.3],
        'Low Carb': [0.25, 0.4, 0.35],
        'High Protein': [0.3, 0.45, 0.25],
        'Keto': [0.05, 0.25, 0.7],
      };
      const [carb, protein, fat] = ratios[goal] || [0.4, 0.3, 0.3];
      setResult(`Daily Macros (${goal}):\n\nCarbs: ${Math.round(calories * carb / 4)}g (${Math.round(carb * 100)}% = ${Math.round(calories * carb)} cal)\nProtein: ${Math.round(calories * protein / 4)}g (${Math.round(protein * 100)}% = ${Math.round(calories * protein)} cal)\nFat: ${Math.round(calories * fat / 9)}g (${Math.round(fat * 100)}% = ${Math.round(calories * fat)} cal)`);
    } else if (slug === 'bmi-calculator') {
      const weight = parseFloat(values.weight || '0');
      const height = parseFloat(values.height || '0');
      if (!weight || !height) { setResult('Please enter weight and height.'); return; }

      const bmi = (weight / (height * height)) * 703;
      let category = '';
      if (bmi < 18.5) category = 'Underweight';
      else if (bmi < 25) category = 'Normal weight';
      else if (bmi < 30) category = 'Overweight';
      else category = 'Obese';

      setResult(`Your BMI: ${bmi.toFixed(1)}\nCategory: ${category}\n\nNote: BMI is a screening tool and does not account for muscle mass or body composition.`);
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 mb-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Calculator</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {inputs.map((input) => (
          <div key={input.name}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {input.label} {input.unit && <span className="text-gray-400">({input.unit})</span>}
            </label>
            {input.type === 'select' ? (
              <select
                value={values[input.name] || ''}
                onChange={(e) => updateValue(input.name, e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              >
                <option value="">Select...</option>
                {input.options?.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : (
              <input
                type="number"
                value={values[input.name] || ''}
                onChange={(e) => updateValue(input.name, e.target.value)}
                placeholder={input.placeholder}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              />
            )}
          </div>
        ))}
      </div>
      <button
        onClick={calculate}
        className="bg-primary-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
      >
        Calculate
      </button>
      {result && (
        <div className="mt-4 bg-orange-50 border border-orange-200 rounded-lg p-4">
          <pre className="text-gray-800 whitespace-pre-wrap font-sans">{result}</pre>
        </div>
      )}
    </div>
  );
}
