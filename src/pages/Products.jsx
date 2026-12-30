import { useState } from 'react';
import { getProductsPageData, PRODUCTS_PER_PAGE } from '../services/productService.js';
import { parseProductsQuery } from '../utils/parseProductsQuery.js';
import { redirect, useLoaderData, useNavigation, useSearchParams } from "react-router-dom";
import FeatureBanner from "../components/Products/FeatureBanner.jsx";
import HeroBanner from "../components/Products/HeroBanner.jsx";
import ProductGrid from '../components/Products/ProductGrid.jsx';
import ProductToolbar from '../components/Products/ProductToolbar.jsx';
import FilterSidebar from '../components/Products/FilterSidebar.jsx';
import Pagination from '../components/Products/Pagination.jsx';

const SORT_OPTIONS = [
  { value: 'featured', label: 'สินค้าแนะนำ' },
  { value: 'price-asc', label: 'ราคา (ต่ำ-สูง)' },
  { value: 'price-desc', label: 'ราคา (สูง-ต่ำ)' },
]

const Products = () => {
  const navigation = useNavigation();
  const { products, totalCount, categories } = useLoaderData();

  // The URL is the single source of truth for page, filters and sort (Back, bookmarks and shared links all work)
  const [ searchParams, setSearchParams ] = useSearchParams();
  const query = parseProductsQuery(searchParams);

  // Changing page/filter/sort keeps the page on screen and dims the results while the next slice loads.
  // (Arriving from another page keeps that page until data is ready; a hard reload shows the route's HydrateFallback.)
  const isUpdating = navigation.state === 'loading' && navigation.location?.pathname === '/products';

  // What the user has ticked/typed but not applied yet. Starts from the URL's applied values.
  const [ selectedCategoryIds, setSelectedCategoryIds ] = useState(query.categoryIds);
  const [ priceRange, setPriceRange ] = useState({ min: query.minPrice, max: query.maxPrice });

  // When the applied filters in the URL change (Apply, Clear, Back button), reset the drafts to match.
  // Only the filter params count: changing sort or page must not throw away what the user is typing.
  // Adjusting state during render is React's recommended way to do this without an effect.
  const filterKey = JSON.stringify([query.categoryIds, query.minPrice, query.maxPrice]);
  const [ prevFilterKey, setPrevFilterKey ] = useState(filterKey);
  if (prevFilterKey !== filterKey) {
    setPrevFilterKey(filterKey);
    setSelectedCategoryIds(query.categoryIds);
    setPriceRange({ min: query.minPrice, max: query.maxPrice });
  }

  // Every filter or sort change starts again from page 1
  function updateSearch(change) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      change(next);
      next.delete('page');
      return next;
    });
  }

  function toggleCategory(categoryId) {
    setSelectedCategoryIds((prevState) => {
      if (prevState.includes(categoryId)) {
        return prevState.filter((state) => state !== categoryId);
      }
      return [
        ...prevState,
        categoryId
      ]
    })
  }
  // The Apply button writes category and price together, so neither drops what was ticked/typed in the other
  function applyFilters() {
    updateSearch((params) => {
      params.delete('category');
      selectedCategoryIds.forEach((id) => params.append('category', id));
      priceRange.min === null ? params.delete('min') : params.set('min', priceRange.min);
      priceRange.max === null ? params.delete('max') : params.set('max', priceRange.max);
    });
  }

  function onPriceRangeChange(field, value) {
    if (value === "") {
      value = null;
    }
    setPriceRange((prevState) => ({
      ...prevState,
      [field]: value
    }))
  }

  function onSortChange(value) {
    updateSearch((params) => {
      value === 'featured' ? params.delete('sort') : params.set('sort', value);
    });
  }
  function onClearAll() {
    setSelectedCategoryIds([]);
    setPriceRange({ min: null, max: null });
    updateSearch((params) => {
      params.delete('category');
      params.delete('min');
      params.delete('max');
    });
  }

  function getPageHref(page) {
    const params = new URLSearchParams(searchParams);
    page === 1 ? params.delete('page') : params.set('page', page);
    const search = params.toString();
    return search ? `?${search}` : '/products';
  }

  // Applied filters (from the URL, not the drafts): each ticked category, plus the price range as one
  const activeFilterCount = query.categoryIds.length + (query.minPrice !== null || query.maxPrice !== null ? 1 : 0);
  // Drafts differ from what's applied in the URL → the Apply button turns on. Categories are compared sorted
  // (tick order doesn't matter); prices as text, because the inputs hold strings and the URL values are numbers.
  const hasPendingChanges =
    [...selectedCategoryIds].sort().join() !== [...query.categoryIds].sort().join() ||
    String(priceRange.min ?? '') !== String(query.minPrice ?? '') ||
    String(priceRange.max ?? '') !== String(query.maxPrice ?? '');
  const totalPages = Math.ceil(totalCount / PRODUCTS_PER_PAGE);
  const from = (query.page - 1) * PRODUCTS_PER_PAGE + 1;
  const to = from + products.length - 1;

  return (
    <div className="min-h-screen bg-white">
      <HeroBanner />
      <div className="mx-auto max-w-6xl px-5 pt-5 pb-16 sm:px-6 lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-8 lg:pt-8">
        <FilterSidebar
          categories={categories}
          selectedCategoryIds={selectedCategoryIds}
          priceRange={priceRange}
          onToggleCategory={toggleCategory}
          onPriceRangeChange={onPriceRangeChange}
          onClearAll={onClearAll}
          onApply={applyFilters}
          hasPendingChanges={hasPendingChanges}
          activeFilterCount={activeFilterCount}
        />
        <div aria-busy={isUpdating} className={`transition-opacity ${isUpdating ? 'opacity-50' : ''}`}>
          <ProductToolbar from={from} to={to} total={totalCount} sortOptions={SORT_OPTIONS} sortValue={query.sort} onSortChange={onSortChange} />
          <ProductGrid products={products} onClearAll={onClearAll}/>
          <Pagination currentPage={query.page} totalPages={totalPages} getPageHref={getPageHref} />
        </div>

      </div>

      <section className="px-5 pb-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <FeatureBanner />
        </div>
      </section>
    </div>
  )
}

export default Products

export const loaderProductsPublic = async ({ request }) => {
  const url = new URL(request.url);
  const productsQuery = parseProductsQuery(url.searchParams);

  // A page number past the last page (an old link, or products were removed): go back to page 1.
  // The database either errors (PGRST103, far past the end) or returns no rows (just past the end).
  const backToFirstPage = () => {
    url.searchParams.delete('page');
    return redirect(url.pathname + url.search);
  };

  try {
    const data = await getProductsPageData(productsQuery);
    if (data.products.length === 0 && productsQuery.page > 1) return backToFirstPage();
    return data;
  } catch (error) {
    if (error.code === 'PGRST103' && productsQuery.page > 1) return backToFirstPage();
    throw error;
  }
}
