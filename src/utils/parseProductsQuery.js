const SORT_VALUES = ['featured', 'price-asc', 'price-desc'];
// Category ids are UUIDs: anything else would make Postgres reject the whole query
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function toPrice(value) {
    if (value === null || value === '') return null;
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : null;
}

// Turns /products?page=2&category=…&min=…&max=…&sort=… into the query the service needs.
// Anyone can type a URL, so every bad value falls back to a safe default instead of breaking the page.
export function parseProductsQuery(searchParams) {
    const page = Number.parseInt(searchParams.get('page'), 10);
    const sort = searchParams.get('sort');

    return {
        page: page >= 1 ? page : 1,
        categoryIds: searchParams.getAll('category').filter((id) => UUID_PATTERN.test(id)),
        minPrice: toPrice(searchParams.get('min')),
        maxPrice: toPrice(searchParams.get('max')),
        sort: SORT_VALUES.includes(sort) ? sort : 'featured',
    };
}
