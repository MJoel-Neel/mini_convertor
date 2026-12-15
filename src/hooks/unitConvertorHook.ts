import { unitConvertorContext } from '@/context/unitConvertorContext';
import { useContext } from 'react';
import type { UnitConvertorContext } from '@/type';

export default function useUnitConvertor(): UnitConvertorContext {
  const context = useContext(unitConvertorContext);
  if (!context) throw new Error('useUnitConvertor doit être utilisé dans UnitConvertorContextProvider.');
  return context;
}
