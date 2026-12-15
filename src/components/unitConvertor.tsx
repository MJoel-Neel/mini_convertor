import { ShieldQuestionMark } from 'lucide-react';
import UnitConvertorDimensionSelect from '@/components/unitConvertorDimensionSelect';
import UnitConvertorUserInput from './unitConvertorUserInput';

export default function UnitConvertor() {
  return <section className="mx-auto w-full max-w-5xl rounded-xl border bg-card px-4 py-8 text-card-foreground shadow-sm sm:px-8 sm:py-10">
    <div className="mb-8 flex items-center justify-center gap-2">
      <div><h1 className="text-center text-xl font-semibold tracking-tight sm:text-2xl">Convertisseur d’unités</h1><p className="mt-1 text-center text-sm text-muted-foreground">Des conversions rapides, précises et sans distraction.</p></div>
      <ShieldQuestionMark aria-hidden="true" className="size-6 shrink-0 text-sky-500" strokeWidth={1.5} />
    </div>
    <div className="mx-auto mb-6 max-w-sm"><UnitConvertorDimensionSelect /></div>
    <UnitConvertorUserInput />
  </section>;
}
