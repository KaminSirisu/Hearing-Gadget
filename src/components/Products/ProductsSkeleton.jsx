// Mirrors the real page: header, sidebar (desktop) / filter button (phone), toolbar, card grid, facts strip
const ProductsSkeleton = ({ count = 12 }) => {
  return (
    <div aria-hidden="true">
      <div className="bg-gradient-to-b from-brand-soft to-white">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-6 lg:pt-14 lg:pb-10">
          <div className="h-10 w-56 animate-pulse rounded-lg bg-slate-200" />
          <div className="mt-4 h-1 w-14 rounded-full bg-slate-200" />
          <div className="mt-5 h-6 w-full max-w-xl animate-pulse rounded bg-slate-200" />
          <div className="mt-3 h-5 w-64 animate-pulse rounded bg-slate-200" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-6 lg:grid lg:grid-cols-[17.5rem_1fr] lg:gap-8">
        <div className="h-12 animate-pulse rounded-2xl bg-slate-200 lg:h-96 lg:rounded-3xl" />

        <div>
          <div className="flex items-center justify-between py-5 lg:pt-0">
            <div className="h-6 w-24 animate-pulse rounded bg-slate-200" />
            <div className="h-11 w-48 animate-pulse rounded-full bg-slate-200" />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 min-[72rem]:grid-cols-4 min-[72rem]:gap-5">
            {Array.from({ length: count }).map((_, index) => (
              <div key={index} className="aspect-[3/4] animate-pulse rounded-lg bg-slate-200" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductsSkeleton
