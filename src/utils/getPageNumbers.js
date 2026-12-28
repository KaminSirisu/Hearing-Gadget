// Page buttons to show: always the first and last page, the current page with one on each side,
// and "…" for the gaps. e.g. (6, 10) → [1, '…', 5, 6, 7, '…', 10]
export function getPageNumbers(currentPage, totalPages) {
    const pages = [];

    for (let page = 1; page <= totalPages; page++) {
        const isEdge = page === 1 || page === totalPages;
        const isNearCurrent = Math.abs(page - currentPage) <= 1;

        if (isEdge || isNearCurrent) {
            pages.push(page);
        } else if (pages[pages.length - 1] !== '…') {
            pages.push('…');
        }
    }

    return pages;
}
