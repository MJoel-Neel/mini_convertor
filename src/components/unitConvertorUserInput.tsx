import { ArrowDownUp, RefreshCw, Copy, Star, Share2, History, Search, Keyboard, Calculator } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import useUnitConvertor from '@/hooks/unitConvertorHook';
import { formatResult, getConversionFormula, parseFormattedNumber, removeDotsAfterFirst, unitData } from '@/lib/convertionBase';
import type { DimensionCategory } from '@/type';
import { toast } from 'sonner';

type ConversionRecord = { category: DimensionCategory; fromUnit: string; toUnit: string; fromValue: number; toValue: number; createdAt: number };
type Favorite = Pick<ConversionRecord, 'category' | 'fromUnit' | 'toUnit'>;
const HISTORY_KEY = 'mini-convertor-history';
const FAVORITES_KEY = 'mini-convertor-favorites';
const PRECISION_KEY = 'mini-convertor-precision';
const readStorage = <T,>(key: string, fallback: T): T => {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
};
const writeStorage = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Persistence is optional when storage is unavailable. */ } };

export default function UnitConvertorUserInput() {
  const { convertion, defaultValues, inputRef, setDefaultUnit, setValues, subUnit, allSubUnits, setDimensionCategory, dimensionCategory } = useUnitConvertor();
  const [fromText, setFromText] = useState('');
  const [toText, setToText] = useState('');
  const [fromSearch, setFromSearch] = useState('');
  const [toSearch, setToSearch] = useState('');
  const [precision, setPrecision] = useState(() => { const saved = Number(readStorage(PRECISION_KEY, 8)); return Number.isInteger(saved) && saved >= 0 && saved <= 20 ? saved : 8; });
  const [history, setHistory] = useState<ConversionRecord[]>(() => { const saved = readStorage<unknown>(HISTORY_KEY, []); return Array.isArray(saved) ? saved as ConversionRecord[] : []; });
  const [favorites, setFavorites] = useState<Favorite[]>(() => { const saved = readStorage<unknown>(FAVORITES_KEY, []); return Array.isArray(saved) ? saved as Favorite[] : []; });
  const [showHistory, setShowHistory] = useState(false);
  const [showFormula, setShowFormula] = useState(false);


  useEffect(() => { writeStorage(HISTORY_KEY, history.slice(0, 30)); }, [history]);
  useEffect(() => { writeStorage(FAVORITES_KEY, favorites); }, [favorites]);
  useEffect(() => { try { localStorage.setItem(PRECISION_KEY, String(precision)); } catch { /* Storage is optional. */ } }, [precision]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get('category') as DimensionCategory | null;
    const supportedCategories: DimensionCategory[] = ['length', 'area', 'angle', 'fuel', 'data-transfer', 'frequency', 'mass', 'pressure', 'data-size', 'time', 'temperature', 'speed', 'volume', 'energy'];
    const category = requestedCategory && supportedCategories.includes(requestedCategory) ? requestedCategory : 'length';
    const from = params.get('from'); const to = params.get('to'); const value = params.get('value');
    if (requestedCategory && supportedCategories.includes(requestedCategory)) setDimensionCategory(category);
    const categoryData = unitData.find((item) => item.dimension === category);
    const allowedUnits =
      categoryData && 'units' in categoryData
        ? Object.keys(categoryData.units ?? {})
        : categoryData?.fromUnits ?? []; if (from && to && allowedUnits.includes(from) && allowedUnits.includes(to)) setDefaultUnit({ fromUnit: from, toUnit: to });
    if (value !== null && parseFormattedNumber(value) !== null) {
      const parsed = parseFormattedNumber(value)!;
      inputRef.current = 'fromInput'; setValues({ fromValue: parsed }); setFromText(value);
    }
    // Initial URL hydration only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setFromText(defaultValues.fromValue == null ? '' : formatResult(defaultValues.fromValue, precision));
    setToText(defaultValues.toValue == null ? '' : formatResult(defaultValues.toValue, precision));
  }, [defaultValues.fromValue, defaultValues.toValue, precision]);

  const filteredFrom = useMemo(() => allSubUnits.filter((unit) => unit.toLowerCase().includes(fromSearch.toLowerCase())), [allSubUnits, fromSearch]);
  const filteredTo = useMemo(() => allSubUnits.filter((unit) => unit.toLowerCase().includes(toSearch.toLowerCase())), [allSubUnits, toSearch]);
  const formula = getConversionFormula(dimensionCategory, subUnit?.fromUnit ?? '', subUnit?.toUnit ?? '');


  const handleValueChange = (raw: string, side: 'from' | 'to') => {
    const normalized = removeDotsAfterFirst(raw).replace(/[^\d.,eE+\-]/g, '');
    if (side === 'from') setFromText(raw); else setToText(raw);
    if (normalized === '') {
      setValues({ fromValue: undefined, toValue: undefined });
      return;
    }
    if (normalized === '-' || normalized === '+' || normalized === '.' || normalized === '-.' || normalized === '+.') return;
    if (normalized.endsWith('.') || /[eE][+-]?$/.test(normalized)) return;
    const parsed = parseFormattedNumber(normalized);
    if (parsed === null) return;
    if (Math.abs(parsed) > Number.MAX_SAFE_INTEGER) { toast.error(`La valeur dépasse la limite prise en charge (${Number.MAX_SAFE_INTEGER}).`); return; }
    inputRef.current = side === 'from' ? 'fromInput' : 'toInput';
    setValues(side === 'from' ? { fromValue: parsed } : { toValue: parsed });
  };

  const changeUnit = (value: string, side: 'from' | 'to') => {
    inputRef.current = side === 'from' ? 'fromInput' : 'toInput';
    setDefaultUnit(side === 'from' ? { fromUnit: value } : { toUnit: value });
  };
  const swapUnits = () => {
    const previousFrom = subUnit?.fromUnit ?? '';
    const previousTo = subUnit?.toUnit ?? '';
    setDefaultUnit({ fromUnit: previousTo, toUnit: previousFrom });
    inputRef.current = 'fromInput';
    setValues({ fromValue: defaultValues.toValue, toValue: defaultValues.fromValue });
    setFromText(toText); setToText(fromText);
  };
  const reset = () => { setDimensionCategory('length'); setValues({ fromValue: undefined, toValue: undefined }); setFromText(''); setToText(''); setFromSearch(''); setToSearch(''); };

  const addHistory = useCallback(() => {
    if (defaultValues.fromValue == null || defaultValues.toValue == null || !subUnit) return;
    const record: ConversionRecord = { category: dimensionCategory, fromUnit: subUnit.fromUnit, toUnit: subUnit.toUnit, fromValue: defaultValues.fromValue, toValue: defaultValues.toValue, createdAt: Date.now() };
    setHistory((previous) => [record, ...previous.filter((item) => !(item.category === record.category && item.fromUnit === record.fromUnit && item.toUnit === record.toUnit && item.fromValue === record.fromValue))].slice(0, 30));
  }, [defaultValues.fromValue, defaultValues.toValue, subUnit, dimensionCategory]);

  const convertNow = useCallback(() => { convertion(); addHistory(); }, [convertion, addHistory]);
  const copyValue = async (side: 'from' | 'to') => {
    const value = side === 'from' ? defaultValues.fromValue : defaultValues.toValue;
    if (value == null) { toast.info('Aucune valeur à copier.'); return; }
    const unit = side === 'from' ? subUnit?.fromUnit : subUnit?.toUnit;
    try { await navigator.clipboard.writeText(`${formatResult(value, precision)} ${unit ?? ''}`.trim()); toast.success('Valeur et unité copiées.'); }
    catch { toast.error('Impossible de copier. Vérifie les autorisations du navigateur.'); }
  };
  const toggleFavorite = () => {
    const favorite: Favorite = { category: dimensionCategory, fromUnit: subUnit?.fromUnit ?? '', toUnit: subUnit?.toUnit ?? '' };
    const exists = favorites.some((item) => item.category === favorite.category && item.fromUnit === favorite.fromUnit && item.toUnit === favorite.toUnit);
    setFavorites((previous) => exists ? previous.filter((item) => !(item.category === favorite.category && item.fromUnit === favorite.fromUnit && item.toUnit === favorite.toUnit)) : [favorite, ...previous]);
    toast.success(exists ? 'Favori supprimé.' : 'Conversion ajoutée aux favoris.');
  };
  const isFavorite = favorites.some((item) => item.category === dimensionCategory && item.fromUnit === subUnit?.fromUnit && item.toUnit === subUnit?.toUnit);
  const applyFavorite = (favorite: Favorite) => { setValues({ fromValue: undefined, toValue: undefined }); setFromText(''); setToText(''); if (favorite.category !== dimensionCategory) setDimensionCategory(favorite.category); setDefaultUnit({ fromUnit: favorite.fromUnit, toUnit: favorite.toUnit }); };
  const share = async () => {
    const url = new URL(window.location.href);
    url.search = new URLSearchParams({ category: dimensionCategory, from: subUnit?.fromUnit ?? '', to: subUnit?.toUnit ?? '', ...(defaultValues.fromValue != null ? { value: String(defaultValues.fromValue) } : {}) }).toString();
    try { await navigator.clipboard.writeText(url.toString()); toast.success('Lien de conversion copié.'); }
    catch { toast.error('Impossible de copier le lien.'); }
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'enter') { event.preventDefault(); convertNow(); }
      if (event.key === 'Escape') { setShowHistory(false); setShowFormula(false); }
    };
    window.addEventListener('keydown', onKeyDown); return () => window.removeEventListener('keydown', onKeyDown);
  }, [convertNow]);

  const renderUnitSelect = (side: 'from' | 'to') => {
    const value = side === 'from' ? subUnit?.fromUnit : subUnit?.toUnit;
    const search = side === 'from' ? fromSearch : toSearch;
    const setSearch = side === 'from' ? setFromSearch : setToSearch;
    const options = side === 'from' ? filteredFrom : filteredTo;
    return <div className="min-w-0 flex-1 sm:flex-none sm:w-44">
      <label className="sr-only" htmlFor={`${side}-unit-search`}>Rechercher une unité ({side === 'from' ? 'source' : 'cible'})</label>
      <div className="relative mb-1"><Search className="absolute left-2 top-2.5 size-3.5 text-muted-foreground" /><Input id={`${side}-unit-search`} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher une unité" className="h-8 pl-7 text-xs" /></div>
      <Select value={value ?? ''} onValueChange={(unit) => changeUnit(unit, side)}>
        <SelectTrigger aria-label={`Unité ${side === 'from' ? 'source' : 'cible'}`} className="w-full"><SelectValue placeholder="Choisir" /></SelectTrigger>
        <SelectContent><SelectGroup><SelectLabel>Unités disponibles</SelectLabel>{options.map((unit) => <SelectItem key={unit} value={unit}>{unit}</SelectItem>)}</SelectGroup></SelectContent>
      </Select>
    </div>;
  };

  return <section className="space-y-5" aria-label="Convertisseur d'unités">
    <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
      <div className="min-w-0 space-y-2">
        <label htmlFor="from-value" className="text-sm font-medium text-muted-foreground">Valeur initiale</label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <Input id="from-value" inputMode="decimal" value={fromText} onChange={(event) => handleValueChange(event.target.value, 'from')} placeholder="Ex. 12,5" className="h-14 min-w-0 text-center text-xl font-semibold sm:text-2xl" aria-label="Valeur à convertir" />
          <div className="flex items-end gap-1">{renderUnitSelect('from')}<Button type="button" size="icon" variant="ghost" aria-label="Copier la valeur initiale" onClick={() => copyValue('from')}><Copy /></Button></div>
        </div>
      </div>
      <Button type="button" variant="outline" size="icon" className="mx-auto mb-1 rotate-90 sm:rotate-0" onClick={swapUnits} aria-label="Inverser les unités"><ArrowDownUp /></Button>
      <div className="min-w-0 space-y-2">
        <label htmlFor="to-value" className="text-sm font-medium text-muted-foreground">Résultat</label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <Input id="to-value" inputMode="decimal" value={toText} onChange={(event) => handleValueChange(event.target.value, 'to')} placeholder="Résultat" className="h-14 min-w-0 text-center text-xl font-semibold sm:text-2xl" aria-label="Valeur convertie" />
          <div className="flex items-end gap-1">{renderUnitSelect('to')}<Button type="button" size="icon" variant="ghost" aria-label="Copier le résultat" onClick={() => copyValue('to')}><Copy /></Button></div>
        </div>
      </div>
    </div>

    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button type="button" onClick={convertNow} disabled={defaultValues.fromValue == null && defaultValues.toValue == null}>Convertir <span className="ml-1 text-xs opacity-70">Ctrl ↵</span></Button>
      <Button type="button" variant="outline" onClick={reset}><RefreshCw className="mr-2 size-4" />Réinitialiser</Button>
      <Button type="button" variant="outline" size="icon" onClick={toggleFavorite} aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}><Star className={isFavorite ? 'fill-current' : ''} /></Button>
      <Button type="button" variant="outline" size="icon" onClick={share} aria-label="Partager cette conversion"><Share2 /></Button>
    </div>

    <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
      <label className="flex items-center gap-2 text-muted-foreground">Précision
        <select value={precision} onChange={(event) => setPrecision(Number(event.target.value))} className="rounded-md border border-input bg-background px-2 py-1 text-foreground" aria-label="Nombre maximal de décimales">
          {[2, 4, 6, 8, 10, 12, 15, 20].map((digits) => <option key={digits} value={digits}>{digits} décimales</option>)}
        </select>
      </label>
      <Button type="button" variant="ghost" size="sm" onClick={() => setShowFormula((value) => !value)}><Calculator className="mr-1 size-4" />Formule</Button>
      <Button type="button" variant="ghost" size="sm" onClick={() => setShowHistory((value) => !value)}><History className="mr-1 size-4" />Historique ({history.length})</Button>
      <span className="flex items-center gap-1 text-xs text-muted-foreground"><Keyboard className="size-3" />Ctrl + Entrée pour convertir</span>
    </div>

    {showFormula && <div className="rounded-lg border bg-muted/40 p-3 text-sm"><p className="mb-1 font-medium">Méthode de conversion</p><p className="text-muted-foreground">{formula}</p></div>}
    {favorites.length > 0 && <div className="space-y-2"><p className="text-sm font-medium">Favoris</p><div className="flex flex-wrap gap-2">{favorites.map((favorite, index) => <Button key={`${favorite.category}-${favorite.fromUnit}-${favorite.toUnit}-${index}`} type="button" size="sm" variant="secondary" onClick={() => applyFavorite(favorite)}><Star className="mr-1 size-3" />{favorite.category} · {favorite.fromUnit} → {favorite.toUnit}</Button>)}</div></div>}
    {showHistory && <div className="space-y-2 rounded-lg border p-3"><div className="flex items-center justify-between"><p className="text-sm font-medium">Historique récent</p><Button type="button" variant="ghost" size="sm" onClick={() => setHistory([])}>Effacer</Button></div>{history.length === 0 ? <p className="text-sm text-muted-foreground">Aucune conversion enregistrée.</p> : <ul className="max-h-48 space-y-1 overflow-y-auto">{history.map((item, index) => <li key={`${item.createdAt}-${index}`}><button type="button" className="w-full rounded px-2 py-1 text-left text-sm hover:bg-muted" onClick={() => { setDimensionCategory(item.category); setDefaultUnit({ fromUnit: item.fromUnit, toUnit: item.toUnit }); inputRef.current = 'fromInput'; setValues({ fromValue: item.fromValue }); setFromText(formatResult(item.fromValue, precision)); }}>{formatResult(item.fromValue, precision)} {item.fromUnit} = {formatResult(item.toValue, precision)} {item.toUnit} <span className="text-xs text-muted-foreground">· {item.category}</span></button></li>)}</ul>}</div>}
  </section>;
}
