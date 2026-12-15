import type { SubUnit, DimensionCategory, UnitConvertorContext, UserInputValues } from '@/type';
import { createContext, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { unitData, convert } from '@/lib/convertionBase';
import { toast } from 'sonner';

export const unitConvertorContext = createContext<null | UnitConvertorContext>(null);
interface UnitConverterProviderProps { children: ReactNode }

export default function UnitConvertorContextProvider({ children }: UnitConverterProviderProps) {
  const [dimensionCategory, setDimensionCategoryState] = useState<DimensionCategory>('length');
  const [subUnit, setSubUnit] = useState<SubUnit>({ fromUnit: 'meter', toUnit: 'kilometer' });
  const [defaultValues, setDefaultValues] = useState<UserInputValues>({});
  const inputRef = useRef<'toInput' | 'fromInput' | null>('fromInput');

  const currentDimension = unitData.find((item) => item.dimension === dimensionCategory);
  const allSubUnits = useMemo(
    () =>
      currentDimension && 'units' in currentDimension
        ? Object.keys(currentDimension.units ?? {})
        : currentDimension?.fromUnits ?? [],
    [currentDimension]
  );
  const allDimension = useMemo(() => unitData.map((item) => item.dimension), []);

  const resetValues = useCallback(() => setDefaultValues({}), []);
  const changeDimension = useCallback((category: DimensionCategory) => {
    const nextDimension = unitData.find((item) => item.dimension === category);
    setDimensionCategoryState(category);
    if (nextDimension) setSubUnit({ fromUnit: nextDimension.baseUnit, toUnit: nextDimension.toUnit });
    resetValues();
  }, [resetValues]);
  const setDefaultUnit = useCallback((value: Partial<SubUnit> | null) => {
    if (!value) return;
    setSubUnit((previous) => ({ ...previous, ...value }));
  }, []);
  const setValues = useCallback((value: UserInputValues) => setDefaultValues((previous) => {
    const next = { ...previous, ...value };
    return Object.keys(next).every((key) => Object.is(next[key as keyof UserInputValues], previous[key as keyof UserInputValues])) ? previous : next;
  }), []);

  const convertion = useCallback(() => {
    const origin = inputRef.current;
    if (!origin) return;
    const source = origin === 'fromInput' ? defaultValues.fromValue : defaultValues.toValue;
    if (source === undefined || source === null || !Number.isFinite(source)) return;
    const fromUnit = origin === 'fromInput' ? subUnit.fromUnit : subUnit.toUnit;
    const toUnit = origin === 'fromInput' ? subUnit.toUnit : subUnit.fromUnit;
    const result = convert(source, dimensionCategory, fromUnit, toUnit);
    if (result === null) {
      toast.error(dimensionCategory === 'temperature' ? 'Cette température est invalide (en dessous du zéro absolu).' : 'Conversion impossible avec ces valeurs ou unités.');
      setValues(origin === 'fromInput' ? { toValue: undefined } : { fromValue: undefined });
      return;
    }
    setValues(origin === 'fromInput' ? { toValue: result } : { fromValue: result });
  }, [defaultValues.fromValue, defaultValues.toValue, subUnit, dimensionCategory, setValues]);

  useEffect(() => {
    if (defaultValues.fromValue !== undefined || defaultValues.toValue !== undefined) convertion();
  }, [subUnit, convertion]);

  const contextValue: UnitConvertorContext = { setDimensionCategory: changeDimension, subUnit, dimensionCategory, allDimension, allSubUnits, setDefaultUnit, setValues, inputRef, defaultValues, convertion };
  return <unitConvertorContext.Provider value={contextValue}>{children}</unitConvertorContext.Provider>;
}
