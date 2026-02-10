'use client';

import { useState } from 'react';

interface Props {
  fromUnit: string;
  toUnit: string;
  conversionFactor: number | null;
  formulaDescription: string;
  isTemperature?: boolean;
}

export default function ConverterCalculator({ fromUnit, toUnit, conversionFactor, formulaDescription, isTemperature }: Props) {
  const [value, setValue] = useState('');

  const calculate = (input: string): string => {
    const num = parseFloat(input);
    if (isNaN(num)) return '';

    if (isTemperature) {
      // Fahrenheit to Celsius
      if (fromUnit === '°F') {
        return ((num - 32) * 5 / 9).toFixed(1);
      }
      // Celsius to Fahrenheit
      return (num * 9 / 5 + 32).toFixed(1);
    }

    if (conversionFactor) {
      return (num * conversionFactor).toFixed(2);
    }

    return '';
  };

  const result = calculate(value);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Calculator</h3>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">{fromUnit}</label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter value"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
          />
        </div>
        <div className="text-2xl text-primary-600 font-bold">=</div>
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">{toUnit}</label>
          <div className="w-full px-4 py-2 bg-orange-50 border border-orange-200 rounded-lg text-lg font-semibold text-primary-900 min-h-[42px]">
            {result || '—'}
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-3">{formulaDescription}</p>
    </div>
  );
}
