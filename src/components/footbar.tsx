export default function Footbar() {
  return <div className="mt-auto w-full border-t py-5">
    <div className="flex flex-wrap items-center justify-center gap-2 px-4 text-center text-xs text-muted-foreground sm:text-sm">
      <span>© {new Date().getFullYear()}</span><span>Mini Convertor</span><span>· Outil gratuit de conversion d’unités</span>
    </div>
  </div>;
}
