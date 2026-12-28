import { useState } from "react";
import { ChevronDown, RotateCcw, SlidersHorizontal } from "lucide-react";

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';
// Greyed out (but still readable for older eyes) while there is nothing new to apply
const applyButton = `w-full min-h-11 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors enabled:hover:bg-brand-hover disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-600 ${focusRing}`;
const priceInput = 'w-full min-w-0 rounded-xl border border-slate-300 px-3 py-2 text-base text-brand-ink tabular-nums placeholder:text-slate-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';

const FilterSidebar = ({ categories, selectedCategoryIds, onToggleCategory, priceRange, onPriceRangeChange, onClearAll, onApply, hasPendingChanges, activeFilterCount }) => {
    // Phones only: the panel is folded behind a button so products show first. Desktop always shows it.
    const [isOpen, setIsOpen] = useState(false);

    // Phones: fold the panel after applying, so the results move up into view instead of staying under the open panel.
    // (Desktop ignores isOpen: the panel is always shown there.)
    function applyAndClose() {
        onApply();
        setIsOpen(false);
    }

    return (
        <aside aria-label="ตัวกรองสินค้า" className="lg:self-start">
            <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-expanded={isOpen}
                aria-controls="product-filters"
                className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-brand-ink lg:hidden ${focusRing}`}
            >
                <span className="flex items-center gap-2.5">
                    <SlidersHorizontal size={20} strokeWidth={1.75} className="text-brand" aria-hidden="true" />
                    ตัวกรองสินค้า
                    {/* While the panel is folded, this is the only sign that filters are on */}
                    {activeFilterCount > 0 && (
                        <>
                            <span aria-hidden="true" className="grid h-6 min-w-6 place-items-center rounded-full bg-brand px-1.5 text-xs text-white tabular-nums">
                                {activeFilterCount}
                            </span>
                            <span className="sr-only">(ใช้อยู่ {activeFilterCount} ตัวกรอง)</span>
                        </>
                    )}
                </span>
                <ChevronDown size={20} strokeWidth={1.75} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>

            <div
                id="product-filters"
                className={`${isOpen ? 'block' : 'hidden'} mt-3 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white lg:mt-0 lg:block`}
            >
                <div className="flex items-center justify-between px-5 py-4">
                    <h2 className="text-base font-bold whitespace-nowrap text-brand-ink">ตัวกรองสินค้า</h2>
                    <button
                        type="button"
                        onClick={onClearAll}
                        className={`flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm font-semibold whitespace-nowrap text-brand hover:text-brand-hover ${focusRing}`}
                    >
                        <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
                        ล้างทั้งหมด
                    </button>
                </div>

                <fieldset className="space-y-4 px-5 py-5">
                    <legend className="float-left mb-1 w-full font-bold text-brand-ink">หมวดหมู่</legend>
                    <ul className="clear-both space-y-1">
                        {categories.map((category) => (
                            <li key={category.id}>
                                {/* The label wraps the checkbox, so the whole row is the tap target */}
                                <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                                    <input
                                        type="checkbox"
                                        checked={selectedCategoryIds.includes(category.id)}
                                        onChange={() => onToggleCategory(category.id)}
                                        className="h-5 w-5 shrink-0 accent-brand"
                                    />
                                    <span>
                                        {category.name} <span className="text-slate-500 tabular-nums">({category.products[0]?.count ?? 0})</span>
                                    </span>
                                </label>
                            </li>
                        ))}
                    </ul>
                </fieldset>

                <fieldset className="space-y-4 px-5 py-5">
                    <legend className="float-left mb-1 w-full font-bold text-brand-ink">ช่วงราคา (บาท)</legend>
                    <div className="clear-both flex items-center gap-2">
                        <input
                            type="number"
                            inputMode="numeric"
                            min="0"
                            placeholder="ราคาเริ่มต้น"
                            aria-label="ราคาเริ่มต้น"
                            onChange={(e) => onPriceRangeChange('min', e.target.value)}
                            value={priceRange.min ?? ''}
                            className={priceInput}
                        />
                        <span className="text-sm" aria-hidden="true">ถึง</span>
                        <input
                            type="number"
                            inputMode="numeric"
                            min="0"
                            placeholder="ราคาสูงสุด"
                            aria-label="ราคาสูงสุด"
                            onChange={(e) => onPriceRangeChange('max', e.target.value)}
                            value={priceRange.max ?? ''}
                            className={priceInput}
                        />
                    </div>
                </fieldset>

                {/* One button applies categories and price together, so nothing changes until the user means it */}
                <div className="px-5 py-5">
                    <button type="button" onClick={applyAndClose} disabled={!hasPendingChanges} className={applyButton}>
                        แสดงผล
                    </button>
                </div>
            </div>
        </aside>
    )
}

export default FilterSidebar;
