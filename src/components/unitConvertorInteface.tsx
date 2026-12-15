import Footbar from '@/components/footbar';
import Navbar from '@/components/navbar';
import UnitConvertor from '@/components/unitConvertor';
import UnitConvertorContextProvider from '@/context/unitConvertorContext';
import { Toaster } from '@/components/ui/sonner';

export default function UnitConvertorInterface() {
  return <UnitConvertorContextProvider>
    <div className="flex min-h-screen flex-col">
      <Toaster />
      <header><Navbar /></header>
      <main className="flex w-full flex-1 items-start px-3 py-8 sm:px-6 sm:py-12"><UnitConvertor /></main>
      <footer><Footbar /></footer>
    </div>
  </UnitConvertorContextProvider>;
}
