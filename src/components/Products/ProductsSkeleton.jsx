// Mirrors the real page: header, sidebar (desktop) / filter button (phone), toolbar, card grid, facts strip
const ProductsSkeleton = ({ count = 12 }) => {
  return (
    <div aria-hidden="true">
      <div className="mx-auto max-w-6xl px-5 pt-8 sm:px-6 lg:pt-12">
        <div className="border-b border-brand-ink/15 pb-6">
          <div className="h-12 w-56 animate-pulse rounded-lg bg-slate-200 motion-reduce:animate-none" />
          <div className="mt-3 h-6 w-full max-w-xl animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
          <div className="mt-3 h-5 w-64 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-5 pb-16 sm:px-6 lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-8 lg:pt-8">
        <div className="h-12 animate-pulse rounded-full bg-slate-200 motion-reduce:animate-none lg:h-96 lg:rounded-lg" />

        <div>
          <div className="flex items-center justify-between py-5">
            <div className="h-6 w-24 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
            <div className="h-11 w-48 animate-pulse rounded-full bg-slate-200 motion-reduce:animate-none" />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 min-[72rem]:grid-cols-4 min-[72rem]:gap-5">
            {Array.from({ length: count }).map((_, index) => (
              <div key={index} className="aspect-[3/4] animate-pulse rounded-lg bg-slate-200 motion-reduce:animate-none" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductsSkeleton
