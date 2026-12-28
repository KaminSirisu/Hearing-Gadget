const ProductToolbar = ({ from, to, total, sortOptions, sortValue, onSortChange }) => {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 py-5 lg:pt-0">
            <p className="text-base tabular-nums" aria-live="polite">
                {total === 0 ? (
                    'ไม่พบสินค้า'
                ) : (
                    <>
                        แสดง <span className="font-semibold text-brand-ink">{from === to ? from : `${from}–${to}`}</span> จาก{' '}
                        <span className="font-semibold text-brand-ink">{total}</span> รายการ
                    </>
                )}
            </p>
            <div className="flex items-center gap-2">
                <label htmlFor="product-sort" className="text-base">เรียงสินค้าตาม</label>
                <select
                    id="product-sort"
                    value={sortValue}
                    onChange={(e) => onSortChange(e.target.value)}
                    className="min-h-11 rounded-full border border-slate-300 bg-white px-4 py-2 text-base text-brand-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                >
                    {sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                </select>
            </div>
        </div>
    )
}

export default ProductToolbar;
