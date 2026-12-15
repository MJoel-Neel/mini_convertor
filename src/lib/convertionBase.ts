import type { DimensionCategory } from '@/type';

type UnitMapDimension = Exclude<DimensionCategory, 'fuel' | 'temperature'>;
type FromUnitsDimension = 'fuel' | 'temperature';
interface BaseUnitData { baseUnit: string; toUnit: string }
interface UnitMapData extends BaseUnitData { dimension: UnitMapDimension; units: Record<string, number>; fromUnits?: never }
interface FromUnitsData extends BaseUnitData { dimension: FromUnitsDimension; fromUnits: readonly string[]; units?: never }
export type UnitData = UnitMapData | FromUnitsData;

export const unitData: UnitData[] = [
  { dimension: 'length', baseUnit: 'meter', toUnit: 'kilometer', units: { millimeter: 0.001, centimeter: 0.01, meter: 1, kilometer: 1000, inch: 0.0254, foot: 0.3048, yard: 0.9144, mile: 1609.344, 'nautical-mile': 1852 } },
  { dimension: 'area', baseUnit: 'sq-meter', toUnit: 'sq-kilometer', units: { 'sq-millimeter': 1e-6, 'sq-centimeter': 1e-4, 'sq-meter': 1, 'sq-kilometer': 1e6, hectare: 10000, acre: 4046.8564224, 'sq-foot': 0.09290304, 'sq-yard': 0.83612736, 'sq-mile': 2589988.110336 } },
  { dimension: 'angle', baseUnit: 'radian', toUnit: 'degree', units: { radian: 1, degree: Math.PI / 180, gradian: Math.PI / 200, arcminute: Math.PI / 10800, arcsecond: Math.PI / 648000 } },
  { dimension: 'fuel', baseUnit: 'L/100km', toUnit: 'km/L', fromUnits: ['L/100km', 'km/L', 'mpg-US', 'mpg-UK'] },
  { dimension: 'data-transfer', baseUnit: 'bps', toUnit: 'mbps', units: { bps: 1, kbps: 1e3, mbps: 1e6, gbps: 1e9, tbps: 1e12 } },
  { dimension: 'frequency', baseUnit: 'hertz', toUnit: 'megahertz', units: { hertz: 1, kilohertz: 1e3, megahertz: 1e6, gigahertz: 1e9, terahertz: 1e12, rpm: 1 / 60 } },
  { dimension: 'mass', baseUnit: 'gram', toUnit: 'kilogram', units: { milligram: 0.001, gram: 1, kilogram: 1000, tonne: 1e6, ounce: 28.349523125, pound: 453.59237, stone: 6350.29318 } },
  { dimension: 'pressure', baseUnit: 'pascal', toUnit: 'kilopascal', units: { pascal: 1, hectopascal: 100, kilopascal: 1000, megapascal: 1e6, bar: 1e5, millibar: 100, atmosphere: 101325, mmHg: 133.322387415, psi: 6894.757293168 } },
  { dimension: 'data-size', baseUnit: 'byte', toUnit: 'kilobyte', units: { byte: 1, kilobyte: 1000, megabyte: 1e6, gigabyte: 1e9, terabyte: 1e12, kibibyte: 1024, mebibyte: 1048576, gibibyte: 1073741824, tebibyte: 1099511627776 } },
  { dimension: 'time', baseUnit: 'second', toUnit: 'minute', units: { millisecond: 0.001, second: 1, minute: 60, hour: 3600, day: 86400, week: 604800, month: 2629800, year: 31557600 } },
  { dimension: 'temperature', baseUnit: 'kelvin', toUnit: 'celsius', fromUnits: ['celsius', 'fahrenheit', 'kelvin'] },
  { dimension: 'speed', baseUnit: 'm/s', toUnit: 'km/h', units: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, 'ft/s': 0.3048, knot: 0.5144444444444445 } },
  { dimension: 'volume', baseUnit: 'liter', toUnit: 'milliliter', units: { milliliter: 0.001, liter: 1, hectoliter: 100, 'cubic-meter': 1000, teaspoon: 0.00492892159375, tablespoon: 0.01478676478125, 'fluid-ounce': 0.0295735295625, cup: 0.2365882365, pint: 0.473176473, quart: 0.946352946, 'gallon-us': 3.785411784, 'gallon-uk': 4.54609 } },
  { dimension: 'energy', baseUnit: 'joule', toUnit: 'kilojoule', units: { joule: 1, kilojoule: 1000, megajoule: 1e6, 'watt-hour': 3600, 'kilowatt-hour': 3.6e6, calorie: 4.184, kilocalorie: 4184, btu: 1055.05585262, electronvolt: 1.602176634e-19 } },
];

function convertTemperature(value: number, from: string, to: string): number | null {
  const kelvin = from === 'celsius' ? value + 273.15 : from === 'fahrenheit' ? (value - 32) * 5 / 9 + 273.15 : from === 'kelvin' ? value : NaN;
  if (!Number.isFinite(kelvin) || kelvin < 0) return null;
  const result = to === 'kelvin' ? kelvin : to === 'celsius' ? kelvin - 273.15 : to === 'fahrenheit' ? (kelvin - 273.15) * 9 / 5 + 32 : NaN;
  return Number.isFinite(result) ? result : null;
}

function convertFuel(value: number, from: string, to: string): number | null {
  const factors: Record<string, number> = { 'L/100km': 100, 'km/L': 100, 'mpg-US': 235.214583, 'mpg-UK': 282.480936 };
  if (!Object.hasOwn(factors, from) || !Object.hasOwn(factors, to) || value < 0) return null;
  if (from === to) return value;
  // Convert to L/100 km. Zero consumption is a valid limiting value, but its reciprocal is infinite.
  const lPer100 = from === 'L/100km' ? value : value === 0 ? 0 : factors[from] / value;
  if (to === 'L/100km') return lPer100;
  if (lPer100 === 0) return null;
  const result = factors[to] / lPer100;
  return Number.isFinite(result) ? result : null;
}

export function convert(value: number, category: DimensionCategory, fromUnit: string, toUnit: string): number | null {
  if (!Number.isFinite(value)) return null;
  if (category === 'temperature') return convertTemperature(value, fromUnit, toUnit);
  if (category === 'fuel') return convertFuel(value, fromUnit, toUnit);
  const data = unitData.find((item) => item.dimension === category);
  if (!data || !('units' in data)) return null;
  const fromFactor = data.units?.[fromUnit];
  const toFactor = data.units?.[toUnit];
  if (!Number.isFinite(fromFactor) || !Number.isFinite(toFactor) || toFactor === 0) return null;
  if (fromFactor === undefined || toFactor === undefined || toFactor === 0) {
    return null;
  }
  const result = value * fromFactor / toFactor;
  return Number.isFinite(result) ? result : null;
}

export function formatResult(value: number | '' | null, maximumFractionDigits = 12): string {
  if (value === '' || value === null) return '';
  if (!Number.isFinite(value)) return '';
  return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: Math.max(0, Math.min(20, maximumFractionDigits)), useGrouping: true }).format(value);
}

export function parseFormattedNumber(input: string): number | null {
  const trimmed = input.trim().replace(/\u00a0/g, ' ');
  if (!trimmed) return null;
  const normalized = trimmed.replace(/[\s']/g, '').replace(',', '.');
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(normalized)) return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

export function removeDotsAfterFirst(value: string): string {
  const normalized = value.replace(',', '.');
  const sign = /^[+-]/.test(normalized) ? normalized[0] : '';
  const unsigned = sign ? normalized.slice(1) : normalized;
  const [integer = '', ...decimals] = unsigned.split('.');
  return sign + integer + (decimals.length ? `.${decimals.join('')}` : '');
}

export function getConversionFormula(category: DimensionCategory, from: string, to: string): string {
  if (category === 'temperature') return 'Conversion via Kelvin (K), unité de référence thermodynamique.';
  if (category === 'fuel') return 'L/100 km ↔ km/L : 100 ÷ valeur ; mpg-US : 235,214583 ÷ L/100 km ; mpg-UK : 282,480936 ÷ L/100 km.';
  const data = unitData.find((item) => item.dimension === category);
  if (!data || !('units' in data)) return 'Formule indisponible.';
  return `Valeur × ${data.units?.[from] ?? 'N/A'} ÷ ${data.units?.[to] ?? 'N/A'}`;
}
