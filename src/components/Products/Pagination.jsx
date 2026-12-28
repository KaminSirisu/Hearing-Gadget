import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getPageNumbers } from "../../utils/getPageNumbers.js";

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';
const pageBox = 'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-base tabular-nums';

// Real links (not buttons): each page has its own URL, so Back, bookmarks and Google all work
const Pagination = ({ currentPage, totalPages, getPageHref }) => {
    if (totalPages <= 1) return null;

    const hasPrevious = currentPage > 1;
    const hasNext = currentPage < totalPages;

    return (
        <nav aria-label="เลือกหน้า" className="mt-10 flex flex-wrap items-center justify-center gap-1 sm:gap-2">
            {hasPrevious ? (
                <Link to={getPageHref(currentPage - 1)} className={`${pageBox} gap-1 px-3 text-brand hover:bg-brand-soft ${focusRing}`}>
                    <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
                    <span className="max-sm:sr-only">ก่อนหน้า</span>
                </Link>
            ) : (
                <span className={`${pageBox} gap-1 px-3 text-slate-400`} aria-hidden="true">
                    <ChevronLeft size={18} strokeWidth={1.75} />
                    <span className="max-sm:hidden">ก่อนหน้า</span>
                </span>
            )}

            <ul className="flex items-center gap-1">
                {getPageNumbers(currentPage, totalPages).map((page, index) => (
                    <li key={page === '…' ? `gap-${index}` : page}>
                        {page === '…' ? (
                            <span className={`${pageBox} text-slate-500`} aria-hidden="true">…</span>
                        ) : page === currentPage ? (
                            <span aria-current="page" className={`${pageBox} bg-brand font-semibold text-white`}>
                                <span className="sr-only">หน้า </span>{page}
                            </span>
                        ) : (
                            <Link to={getPageHref(page)} className={`${pageBox} text-brand-ink hover:bg-brand-soft ${focusRing}`}>
                                <span className="sr-only">หน้า </span>{page}
                            </Link>
                        )}
                    </li>
                ))}
            </ul>

            {hasNext ? (
                <Link to={getPageHref(currentPage + 1)} className={`${pageBox} gap-1 px-3 text-brand hover:bg-brand-soft ${focusRing}`}>
                    <span className="max-sm:sr-only">ถัดไป</span>
                    <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
                </Link>
            ) : (
                <span className={`${pageBox} gap-1 px-3 text-slate-400`} aria-hidden="true">
                    <span className="max-sm:hidden">ถัดไป</span>
                    <ChevronRight size={18} strokeWidth={1.75} />
                </span>
            )}
        </nav>
    )
}

export default Pagination;
