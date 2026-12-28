import { supabase } from "../libs/supabase.js";
import { slugify } from "../utils/slugify.js";
import { getPublicCategories } from "./categoryService.js";

export async function getProducts() {
    const { data, error } = await supabase
        .from("products")
        .select(`
            *,
            categories(name),
            product_images(
                id,
                image_path,
                display_order
            )
        `);

    if (error) throw error;

    return data;
}

export async function getProduct(id) {
    const { data, error } = await supabase
        .from("products")
        .select(`
            *,
            categories(name),
            product_images(
                id,
                image_path,
                display_order
            )
        `)
        .eq("id", id)
        .single();

    if (error) throw error;

    return data;
}

// The slug is the product's web address (/products/<slug>). Admins can type their own;
// a blank one falls back to the name. It must be non-empty and not used by another product,
// otherwise that product's page can't be opened.
async function buildSlug(product, excludeId) {
    const slug = slugify(product.slug || product.name);

    if (!slug) {
        const error = new Error('Slug is empty');
        error.code = 'SLUG_EMPTY';
        throw error;
    }

    let query = supabase.from("products").select("id").eq("slug", slug);
    if (excludeId) query = query.neq("id", excludeId);

    const { data, error } = await query;
    if (error) throw error;

    if (data.length > 0) {
        const takenError = new Error('Slug already used');
        takenError.code = 'SLUG_TAKEN';
        throw takenError;
    }

    return slug;
}

export async function createProduct(product) {
    const productData = {
        ...product,
        slug: await buildSlug(product),
        price: Number(product.price),
    }
    
    const { data, error } = await supabase
        .from("products")
        .insert(productData)
        .select()
        .single();

        if (error) throw error;

        return data;
}

export async function updateProduct(id, product) {
    const { image, ...productData } = product;

    // Uses the slug from the form, so renaming a product no longer changes its web address
    productData.slug = await buildSlug(productData, id);
    productData.price = Number(productData.price);

    const { data, error } = await supabase
        .from("products")
        .update(productData)
        .eq("id", id)
        .select()
        .single();

    if (error) throw error;

    return data;
}

export async function deleteProduct(id) {
    const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", id);

    if (error) throw error;
};

export const PRODUCTS_PER_PAGE = 20;

// "สินค้าแนะนำ" = products marked featured first, newest next. Every sort ends with id,
// so products with the same price keep a fixed order and never jump between pages.
const SORT_ORDERS = {
    'featured': [['featured', false], ['created_at', false]],
    'price-asc': [['price', true]],
    'price-desc': [['price', false]],
};

// Public /products: one page of active products, filtered and sorted by the database
export async function getPublicProducts({ page, categoryIds, minPrice, maxPrice, sort }) {
    const from = (page - 1) * PRODUCTS_PER_PAGE;

    let query = supabase
        .from("products")
        .select(`
            id,
            name,
            slug,
            price,
            category_id,
            product_images(
                id,
                image_path,
                display_order
            )
        `, { count: "exact" })
        .eq("is_active", true);

    if (categoryIds.length > 0) query = query.in("category_id", categoryIds);
    if (minPrice !== null) query = query.gte("price", minPrice);
    if (maxPrice !== null) query = query.lte("price", maxPrice);

    for (const [column, ascending] of SORT_ORDERS[sort]) {
        query = query.order(column, { ascending, nullsFirst: false });
    }

    const { data, error, count } = await query
        .order("id")
        .range(from, from + PRODUCTS_PER_PAGE - 1);

    if (error) throw error;

    return { products: data, totalCount: count };
}

export async function getProductsPageData(productsQuery) {
    const [
        { products, totalCount },
        categories
    ] = await Promise.all([
        getPublicProducts(productsQuery),
        getPublicCategories()
    ])

    return {
        products,
        totalCount,
        categories
    }
}

// Home's recommended models: only the price comes from the DB, their specs are written on Home
export async function getProductPricesBySlugs(slugs) {
    const { data, error } = await supabase
        .from("products")
        .select("slug, price")
        .in("slug", slugs)
        .eq("is_active", true);

    if (error) throw error;

    return data;
}

export async function getProductBySlug(slug) {
    const { data, error } = await supabase
        .from("products")
        .select(`
            *,
            categories(name),
            product_images(
                image_path,
                display_order
            )
        `)
        .eq('slug', slug)
        // Inactive products are hidden from the public site, also by direct link
        .eq('is_active', true)
        // null when nothing matches, instead of an error, so the page can show "not found"
        .maybeSingle()

    if (error) throw error;

    return data;
}